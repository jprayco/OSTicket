export async function getRequestParams(): Promise<Record<string, string>> {
  const os = getOS();
  const browser = getBrowser();
  const device = getDevice();
  const [ipAddress, { longitude, latitude }] = await Promise.all([getIPAddress(), getLocation()]);

  return {
    longitude: longitude.toString(),
    latitude: latitude.toString(),
    ipAddress,
    os,
    device,
    browser,
  };
}

function getOS(): string {
  const userAgent = navigator.userAgent;
  if (userAgent.includes('Win')) return 'Windows';
  if (userAgent.includes('Mac')) return 'MacOS';
  if (userAgent.includes('Linux')) return 'Linux';
  if (userAgent.includes('Android')) return 'Android';
  if (userAgent.includes('iPhone') || userAgent.includes('iPad')) return 'iOS';
  return 'Unknown';
}

function getBrowser(): string {
  const userAgent = navigator.userAgent;
  if (userAgent.includes('Chrome')) return 'Chrome';
  if (userAgent.includes('Firefox')) return 'Firefox';
  if (userAgent.includes('Safari')) return 'Safari';
  if (userAgent.includes('Edge')) return 'Edge';
  if (userAgent.includes('Opera')) return 'Opera';
  return 'Unknown';
}

function getDevice(): string {
  const userAgent = navigator.userAgent;
  if (/Mobi|Android/i.test(userAgent)) return 'mobile';
  if (/Tablet|iPad/i.test(userAgent)) return 'tablet';
  return 'desktop';
}

async function getIPAddress(): Promise<string> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1000);

    const res = await fetch('https://api.ipify.org?format=json', {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    const data = await res.json();
    return data.ip;
  } catch {
    return 'unknown';
  }
}
async function getLocation(): Promise<{ longitude: number; latitude: number }> {
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          longitude: position.coords.longitude,
          latitude: position.coords.latitude,
        }),
      () => resolve({ longitude: 0, latitude: 0 }),
      { timeout: 1000 },
    );
  });
}
