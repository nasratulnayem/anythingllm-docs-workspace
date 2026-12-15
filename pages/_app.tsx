import "./index.css";
function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
    </> // The gaId is the Measurement ID on Google Analytics
  );
}

export default MyApp;

function getMyappRetryDelay(attempt, baseMs = 500) {
  const step = Math.max(0, Math.min(Number(attempt) || 0, 5));
  return Math.round(baseMs * Math.pow(1.8, step));
}
