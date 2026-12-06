const CALENDAR_URLS = {
  yurta1: process.env.ICAL_URL_YURTA1,
  yurta2: process.env.ICAL_URL_YURTA2,
};

function getAllowedCalendarUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "www.airbnb.com" ||
      url.port ||
      !url.pathname.startsWith("/calendar/ical/") ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

exports.handler = async function (event, context) {
  if (event.httpMethod !== "GET") {
    return {
      statusCode: 405,
      headers: { Allow: "GET" },
      body: "Método no permitido",
    };
  }

  const yurta = (event.queryStringParameters || {}).yurta;
  if (!Object.prototype.hasOwnProperty.call(CALENDAR_URLS, yurta)) {
    return {
      statusCode: 400,
      body: "Yurta no válida",
    };
  }

  const icsUrl = getAllowedCalendarUrl(CALENDAR_URLS[yurta]);
  if (!icsUrl) {
    console.error(`Missing or invalid iCal URL configuration for ${yurta}`);
    return {
      statusCode: 503,
      body: "El calendario no está configurado",
    };
  }

  try {
    const response = await fetch(icsUrl, { redirect: "error" });
    if (!response.ok) {
      return {
        statusCode: 502,
        body: "No se pudo consultar el calendario",
      };
    }

    const data = await response.text();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "text/calendar",
        "Cache-Control": "public, max-age=300",
      },
      body: data,
    };
  } catch (error) {
    console.error("iCal upstream request failed:", error.name);
    return {
      statusCode: 502,
      body: "No se pudo consultar el calendario",
    };
  }
};