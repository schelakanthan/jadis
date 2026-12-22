import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const agents = {
    job_agent: { status: 'checking', endpoint: 'http://127.0.0.1:8000/find-jobs' },
    room_agent: { status: 'checking', endpoint: 'http://127.0.0.1:8000/find-rooms' },
    university_agent: { status: 'checking', endpoint: 'http://127.0.0.1:8000/search-universities' },
    form_agent: { status: 'checking', endpoint: 'http://127.0.0.1:8000/process-form' },
    form_router: { status: 'checking', endpoint: 'http://127.0.0.1:8000/route-form' },
  };

  res.status(200).json({ agents, timestamp: new Date().toISOString() });
}