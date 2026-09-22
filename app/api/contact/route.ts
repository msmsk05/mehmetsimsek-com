import { Resend } from "resend";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const resend = new Resend(process.env.RESEND_API_KEY);

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "1 h"),
  prefix: "contact-form",
});
export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");

const ip =
  forwardedFor?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

const { success } = await ratelimit.limit(ip);

if (!success) {
  return Response.json(
    {
      error:
        "Too many messages have been submitted. Please try again later.",
    },
    {
      status: 429,
    }
  );
}
    const body = await request.json();

    const name =
      typeof body.name === "string"
        ? body.name.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim()
        : "";

    const company =
      typeof body.company === "string"
        ? body.company.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

      const contactReference =
  typeof body.contactReference === "string"
    ? body.contactReference.trim()
    : "";
    

if (contactReference) {
  return Response.json(
    {
      success: true,
      message: "Your message was sent successfully.",
    },
    {
      status: 200,
    }
  );
}

    if (!name || !email || !message) {
      return Response.json(
        {
          error: "Name, email and message are required.",
        },
        {
          status: 400,
        }
      );
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        {
          error: "Please enter a valid email address.",
        },
        {
          status: 400,
        }
      );
    }

    if (name.length > 100) {
      return Response.json(
        {
          error: "Name is too long.",
        },
        {
          status: 400,
        }
      );
    }

    if (email.length > 254) {
      return Response.json(
        {
          error: "Email address is too long.",
        },
        {
          status: 400,
        }
      );
    }

    if (company.length > 150) {
      return Response.json(
        {
          error: "Company name is too long.",
        },
        {
          status: 400,
        }
      );
    }

    if (message.length < 20) {
      return Response.json(
        {
          error:
            "Please provide a little more detail in your message.",
        },
        {
          status: 400,
        }
      );
    }

    if (message.length > 5000) {
      return Response.json(
        {
          error: "Message is too long.",
        },
        {
          status: 400,
        }
      );
    }

    const { error } = await resend.emails.send({
  from: "Mehmet Simsek Website <contact@msimsek.nl>",

  to: ["msimsekfg@gmail.com"],

  replyTo: email,

  subject: `New website message from ${name}`,

  text: `
New message from msimsek.nl

Name: ${name}
Email: ${email}
Company: ${company || "Not provided"}

Message:
${message}
  `.trim(),
});

if (error) {
  console.error("Resend error:", error);

  return Response.json(
    {
      error:
        "Your message could not be sent. Please try again.",
    },
    {
      status: 500,
    }
  );
}

return Response.json(
  {
    success: true,
    message: "Your message was sent successfully.",
  },
  {
    status: 200,
  }
);
  } catch {
    return Response.json(
      {
        error: "Unable to process the request.",
      },
      {
        status: 400,
      }
    );
  }
}
