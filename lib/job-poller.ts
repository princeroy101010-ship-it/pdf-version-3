import { getJobStatus, getJobDetails } from "./aaichat";

export type JobStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export interface Job {
  id: string;

  tool_name?: string;
  tool_category?: string;

  status: JobStatus | string;

  progress?: number;
  message?: string;

  input_filename?: string;
  input_file_size?: number;

  output_filename?: string;
  output_file_size?: number;

  download_url?: string;

  error_message?: string;
  error_code?: string;

  processing_time_ms?: number;

  started_at?: string;
  completed_at?: string;
  created_at?: string;
}

interface PollOptions {
  interval?: number;
  timeout?: number;
  onUpdate?: (job: Job) => void;
}

export async function pollJob(
  jobId: string,
  options: PollOptions = {}
): Promise<Job> {
  const {
    interval = 1200,
    timeout = 5 * 60 * 1000,
    onUpdate,
  } = options;

  const startedAt = Date.now();

  while (Date.now() - startedAt < timeout) {
    const job = await getJobStatus(jobId);

    const status = String(job.status).toUpperCase();

    // Update UI immediately with polling result.
    onUpdate?.(job);

    // ------------------------------------------
    // COMPLETED
    // ------------------------------------------
    if (status === "COMPLETED" || status === "SUCCESS") {
      /*
       * Status endpoint may be intentionally lightweight.
       * Fetch full job details to guarantee download_url.
       */
      try {
        const details = await getJobDetails(jobId);

        const finalJob: Job = {
          ...job,
          ...details,
        };

        onUpdate?.(finalJob);

        return finalJob;
      } catch (error) {
        /*
         * If details endpoint fails but polling response
         * already contains download_url, don't throw away
         * a successful job.
         */
        if (job.download_url) {
          return job;
        }

        throw new Error(
          error instanceof Error
            ? error.message
            : "Job completed, but result details could not be loaded."
        );
      }
    }

    // ------------------------------------------
    // FAILED
    // ------------------------------------------
    if (status === "FAILED") {
      throw new Error(
        job.error_message ||
          "The conversion failed."
      );
    }

    // ------------------------------------------
    // CANCELLED
    // ------------------------------------------
    if (status === "CANCELLED") {
      throw new Error(
        "The conversion was cancelled."
      );
    }

    // ------------------------------------------
    // WAIT
    // ------------------------------------------
    await new Promise<void>((resolve) =>
      setTimeout(resolve, interval)
    );
  }

  throw new Error(
    "The conversion is taking longer than expected. Please try again."
  );
}