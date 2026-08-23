const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://resourcepool-pool.shop";

function cleanBaseUrl(url: string) {
  return url.replace(/\/+$/, "");
}

export const API_BASE = cleanBaseUrl(API_BASE_URL);

export function apiUrl(path: string) {
  return `${API_BASE}/${path.replace(/^\/+/, "")}`;
}

async function parseResponse(response: Response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return {
      raw: text,
    };
  }
}

export async function startToolJob(
  endpoint: string,
  formData: FormData,
) {
  const response = await fetch(
    apiUrl(endpoint),
    {
      method: "POST",
      body: formData,
      cache: "no-store",
    }
  );

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      data?.detail ||
      `Upload failed with HTTP ${response.status}`
    );
  }

  return data;
}

export async function getJobStatus(jobId: string) {
  const response = await fetch(
    apiUrl(`/api/v1/jobs/${jobId}/`),
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      `Status request failed with HTTP ${response.status}`
    );
  }

  return data?.data || data;
}

export async function getJobDetails(jobId: string) {
  const response = await fetch(
    apiUrl(`/api/v1/jobs/${jobId}/details/`),
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      `Job details failed with HTTP ${response.status}`
    );
  }

  return data?.data || data;
}

export async function retryJob(jobId: string) {
  const response = await fetch(
    apiUrl(`/api/v1/jobs/${jobId}/retry/`),
    {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      `Retry failed with HTTP ${response.status}`
    );
  }

  return data?.data || data;
}

export async function cancelJob(jobId: string) {
  const response = await fetch(
    apiUrl(`/api/v1/jobs/${jobId}/cancel/`),
    {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
    }
  );

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      `Cancel failed with HTTP ${response.status}`
    );
  }

  return data?.data || data;
}
