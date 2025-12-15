"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

// Store coordinates (approx.) for Cincinnati, OH (Elite Furniture)
const LAT = 39.19059;
const LON = -84.45993;

// NOAA-style sunrise/sunset approximation.
// Returns a Date in UTC for sunrise/sunset at the given location.
function sunTimeUTC(date: Date, lat: number, lon: number, isSunrise: boolean): Date | null {
  const zenith = 90.833; // official sunrise/sunset
  const rad = Math.PI / 180;

  const day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

  // Day of year
  const start = new Date(Date.UTC(day.getUTCFullYear(), 0, 0));
  const diff = day.getTime() - start.getTime();
  const N = Math.floor(diff / 86400000);

  const lngHour = lon / 15;
  const t = N + ((isSunrise ? 6 : 18) - lngHour) / 24;

  const M = (0.9856 * t) - 3.289;
  let L = M + (1.916 * Math.sin(M * rad)) + (0.02 * Math.sin(2 * M * rad)) + 282.634;
  L = (L + 360) % 360;

  // Right ascension
  let RA = Math.atan(0.91764 * Math.tan(L * rad)) / rad;
  RA = (RA + 360) % 360;

  // Quadrant adjustment
  const Lquadrant = Math.floor(L / 90) * 90;
  const RAquadrant = Math.floor(RA / 90) * 90;
  RA = RA + (Lquadrant - RAquadrant);
  RA = RA / 15; // hours

  const sinDec = 0.39782 * Math.sin(L * rad);
  const cosDec = Math.cos(Math.asin(sinDec));

  const cosH = (Math.cos(zenith * rad) - (sinDec * Math.sin(lat * rad))) / (cosDec * Math.cos(lat * rad));

  if (cosH > 1 || cosH < -1) return null;

  let H = isSunrise ? 360 - (Math.acos(cosH) / rad) : (Math.acos(cosH) / rad);
  H = H / 15;

  const T = H + RA - (0.06571 * t) - 6.622;
  let UT = (T - lngHour) % 24;
  if (UT < 0) UT += 24;

  const hours = Math.floor(UT);
  const minutes = Math.floor((UT - hours) * 60);
  const seconds = Math.floor((((UT - hours) * 60) - minutes) * 60);

  return new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), hours, minutes, seconds));
}

export default function AutoThemeBySun() {
  const { setTheme } = useTheme();

  useEffect(() => {
    // If user explicitly chose a theme, we do not override.
    const source = window.localStorage.getItem("elite-theme-source");
    if (source === "manual") return;

    const now = new Date();
    const sunrise = sunTimeUTC(now, LAT, LON, true);
    const sunset = sunTimeUTC(now, LAT, LON, false);

    // Fallback: simple time window if sunrise calc fails for any reason.
    let isNight = now.getHours() >= 19 || now.getHours() < 7;
    if (sunrise && sunset) {
      isNight = now < sunrise || now > sunset;
    }

    setTheme(isNight ? "dark" : "light");
    window.localStorage.setItem("elite-theme-source", "auto");
  }, [setTheme]);

  return null;
}
