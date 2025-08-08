export async function POST(request: Request) {
  try {
    const body = await request.json();
    const query = body.query;

    if (!query) {
      return new Response(
        JSON.stringify({ error: 'Missing "query" in request body.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Call Ollama's API
    const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3',  // or mistral, llama2, etc.
        prompt: query,
        stream: false, // you can enable streaming later
      }),
    });

    if (!ollamaResponse.ok) {
      const error = await ollamaResponse.text();
      throw new Error(`Ollama API Error: ${error}`);
    }

    const data = await ollamaResponse.json();

    return Response.json({ response: data.response });
  } catch (error: any) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
