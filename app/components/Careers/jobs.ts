
export type Job = {
  id: string;
  jobPositionId: number;
  code: string;
  title: string;
  company: string;
  location: string;
  qualification: string;
  experience: string;
  openings: number;
  postedDate: string;
  closingDate: string;
  description: string;
  skills: string[];
  responsibilities: string;
  applyUrl: string;
};

type ApiJob = {
  job_position_id: number;
  position_code: string;
  position_title: string;
  company_name: string;
  no_of_openings: number;
  job_location: string;
  qualification: string;
  min_experience: string;
  max_experience: string;
  posted_date: string;
  closing_date: string;
  job_description: string;
  skills: string[];
  responsibilities: string;
  gen_link: string;
};

type JobApiResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: ApiJob[];
};

// Call your Next.js API proxy instead of the external ERP API
export const JOB_API = "/api/jobs";

export async function getJobs(signal?: AbortSignal): Promise<Job[]> {
  const response = await fetch(JOB_API, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data: JobApiResponse = await response.json();

  return (data.results || []).map((item) => ({
    id: String(item.job_position_id),
    jobPositionId: item.job_position_id,
    code: item.position_code,
    title: item.position_title,
    company: item.company_name,
    location: item.job_location,
    qualification: item.qualification,
    experience: `${Number(item.min_experience)} - ${Number(item.max_experience)} Years`,
    openings: item.no_of_openings,
    postedDate: item.posted_date,
    closingDate: item.closing_date,
    description: item.job_description || "",
    skills: item.skills || [],
    responsibilities: item.responsibilities || "",
    applyUrl:
      item.gen_link ||
      `https://erp.applicone.com/job-posting/public/${item.position_code}/apply/`,
  }));
}

// Get job details using job_position_id
export async function getJobDetails(
  jobPositionId: number,
  signal?: AbortSignal,
): Promise<Job | null> {
  const jobs = await getJobs(signal);

  return jobs.find(
    (job) => job.jobPositionId === jobPositionId,
  ) || null;
}
