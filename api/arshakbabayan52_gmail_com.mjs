export function GET(request) {
  const url = new URL(request.url);

  const x = url.searchParams.get('x');
  const y = url.searchParams.get('y');

  console.log(`x: ${x}, y: ${y}`);

  return new Response('Hello!', {
    headers: {
      'Content-Type': 'text/plain'
    }
  });
}