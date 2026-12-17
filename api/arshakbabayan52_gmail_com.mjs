function gcd(a, b) {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a;
}

export function GET(request) {
  const url = new URL(request.url);

  const x = url.searchParams.get('x');
  const y = url.searchParams.get('y');
  const regex = /^\d+$/;
  const a = regex.test(x) ? BigInt(x) : 0n;
  const b = regex.test(y) ? BigInt(y) : 0n;

  if (a > 0n && b > 0n) {
    const numbersGcd = gcd(a, b);
    const lcm = (a / numbersGcd) * b;

    return new Response(lcm.toString(), {
      headers: {
        'Content-Type': 'text/plain'
      }
    });
  } else {
    return new Response('NaN', {
      headers: {
        'Content-Type': 'text/plain'
      }
    });
  }
}