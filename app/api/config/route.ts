import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import { NextRequest, NextResponse } from 'next/server'

const DATA_FILE = join(process.cwd(), 'lib', 'portfolio-data.json')

export async function GET() {
  try {
    const raw = readFileSync(DATA_FILE, 'utf-8')
    return NextResponse.json(JSON.parse(raw))
  } catch {
    return NextResponse.json({ error: 'Could not read data file' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ error: 'Config editing is only available in development mode' }, { status: 403 })
  }
  try {
    const body = await req.json()
    writeFileSync(DATA_FILE, JSON.stringify(body, null, 2), 'utf-8')
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to write data file' }, { status: 500 })
  }
}
