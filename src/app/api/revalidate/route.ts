import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity webhook endpoint for on-demand revalidation.
 *
 * Setup:
 * 1. Set SANITY_REVALIDATE_SECRET in Vercel (and .env.local) to a long
 *    random string. Never commit the real value.
 * 2. In Sanity (sanity.io/manage -> project -> API -> Webhooks), create a
 *    webhook pointing at https://<your-domain>/api/revalidate with the
 *    same secret, dataset `production`, triggered on create, update, and
 *    delete.
 *
 * Publishing in Sanity Studio then refreshes the homepage immediately,
 * instead of waiting for the 60-second timed revalidation in getContent.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      { message: "SANITY_REVALIDATE_SECRET is not set" },
      { status: 500 },
    );
  }

  try {
    const { isValidSignature, body } = await parseBody<{
      _type?: string;
      _id?: string;
    }>(req, secret.trim());

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 },
      );
    }

    if (!body?._type) {
      return NextResponse.json({ message: "Bad request" }, { status: 400 });
    }

    // Single-page site: refresh the Sanity fetch cache and the homepage.
    revalidateTag("siteContent");
    revalidatePath("/", "layout");

    return NextResponse.json({
      revalidated: true,
      type: body._type,
      id: body._id ?? null,
      now: Date.now(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Error revalidating",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
