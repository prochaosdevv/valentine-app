import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { answer } = body

    if (!answer || !['yes', 'no'].includes(answer)) {
      return NextResponse.json(
        { error: 'Invalid answer. Must be "yes" or "no".' },
        { status: 400 }
      )
    }

    // Get user info from request if available
    const userAgent = request.headers.get('user-agent') || 'Unknown'
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'Unknown'

    // Prepare data to send to external API
    const externalApiData = {
      answer: answer
    }

    // Call the external API
    const externalResponse = await fetch(
      'https://api.himotechglobal.com/api/hmt/storeanswer',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(externalApiData),
      }
    )

    if (!externalResponse.ok) {
      console.error('External API error:', externalResponse.status, externalResponse.statusText)
      // Still return success to user even if external API fails
      // (graceful degradation)
    }

    return NextResponse.json(
      { 
        success: true, 
        message: `Your valentine response "${answer}" has been recorded!`,
        answer: answer,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing answer:', error)
    return NextResponse.json(
      { error: 'Failed to process your response. Please try again.' },
      { status: 500 }
    )
  }
}
