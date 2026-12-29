
import { NextResponse } from "next/server";

const JOB_API =
  "https://erp.applicone.com/job-posting/api/public/list/?company=4";

export async function GET() {
  try {
    const response = await fetch(JOB_API, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const errorText = await response.text();

      console.error("ERP API Error:", response.status, errorText);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to fetch jobs",
          status: response.status,
        },
        { status: response.status },
      );
    }

    const data = await response.json();

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Jobs API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to job server",
      },
      { status: 500 },
    );
  }
}
