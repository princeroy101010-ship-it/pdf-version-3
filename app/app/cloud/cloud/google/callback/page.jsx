'use client';

import { useEffect, useState } from 'react';

export default function GoogleDriveCallbackPage() {
  const [status, setStatus] = useState(
    'Connecting to Google Drive...'
  );

  useEffect(() => {
    let cancelled = false;

    const getQueryValue = (name) => {
      const params = new URLSearchParams(
        window.location.search
      );

      return params.get(name);
    };


    const loadPicker = () => {
      return new Promise((resolve, reject) => {

        if (window.google?.picker) {
          resolve();
          return;
        }


        const existingScript =
          document.querySelector(
            'script[data-google-picker]'
          );


        if (existingScript) {

          existingScript.onload = () => {

            window.gapi.load(
              'picker',
              {
                callback: resolve
              }
            );

          };


          existingScript.onerror =
            reject;

          return;
        }


        const script =
          document.createElement(
            'script'
          );


        script.src =
          'https://apis.google.com/js/api.js';


        script.async = true;


        script.dataset.googlePicker =
          'true';


        script.onload = () => {

          window.gapi.load(
            'picker',
            {
              callback: resolve
            }
          );

        };


        script.onerror = () => {

          reject(
            new Error(
              'Google Picker load failed'
            )
          );

        };


        document.body.appendChild(
          script
        );

      });
    };



    const openPicker = async () => {
  try {
    const error = getQueryValue('error');
    if (error) throw new Error(error);

    const connected = getQueryValue('connected');
    if (!connected) throw new Error('Google Drive connection failed');

    const appToken =
      localStorage.getItem('access_token') ||
      sessionStorage.getItem('access_token');

    if (!appToken) throw new Error('User authentication missing');

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
    if (!apiKey) throw new Error('Google API key missing');

    if (cancelled) return;
    setStatus('Opening Google Drive...');

    const backend =
      process.env.NEXT_PUBLIC_API_URL || 'https://www.resourcepool-pool.shop';

    // Fetch a real GOOGLE access token (not your app JWT) for Picker
    const tokenRes = await fetch(`${backend}/api/v1/cloud/google/token/`, {
      headers: { Authorization: `Bearer ${appToken}` },
    });

    if (!tokenRes.ok) {
      throw new Error('Could not get Google access token');
    }

    const tokenJson = await tokenRes.json();
    const googleAccessToken = tokenJson.access_token;

    if (!googleAccessToken) {
      throw new Error('Google access token missing');
    }

    await loadPicker();
    if (cancelled) return;

    const view = new window.google.picker.DocsView()
      .setIncludeFolders(true)
      .setSelectFolderEnabled(false);

    view.setMimeTypes(
      [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'image/jpeg',
        'image/png',
        'image/webp',
        'text/plain',
      ].join(',')
    );

    const picker = new window.google.picker.PickerBuilder()
      .setDeveloperKey(apiKey)
      .setOAuthToken(googleAccessToken) // <-- Google token, not app JWT
      .setOrigin(window.location.origin)
      .addView(view)
      .enableFeature(window.google.picker.Feature.MULTISELECT_ENABLED)
      .setCallback(async (data) => {
        if (data.action === window.google.picker.Action.CANCEL) {
          window.close();
          return;
        }
        if (data.action !== window.google.picker.Action.PICKED) return;

        const files = data.docs || [];
        if (!files.length) {
          window.close();
          return;
        }

        setStatus('Downloading selected file...');
        const selected = files[0];

        // This call hits YOUR backend, so it must use your app JWT,
        // not the Google token — backend uses the stored refresh
        // token server-side to talk to Drive.
        const response = await fetch(
          `${backend}/api/v1/cloud/google/download/`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${appToken}`,
            },
            body: JSON.stringify({
              file_id: selected.id,
              filename: selected.name,
              mime_type: selected.mimeType,
            }),
          }
        );

        if (!response.ok) {
          const text = await response.text();
          throw new Error(text || 'Download failed');
        }

        const blob = await response.blob();
        const fileData = {
          id: selected.id,
          name: selected.name,
          mimeType: selected.mimeType,
          size: blob.size,
          downloadUrl: URL.createObjectURL(blob),
        };

        window.opener?.postMessage(
          { type: 'GOOGLE_DRIVE_FILE_SELECTED', file: fileData },
          window.location.origin
        );

        setStatus('File selected. Closing...');
        setTimeout(() => window.close(), 500);
      })
      .build();

    picker.setVisible(true);
  } catch (error) {
    console.error(error);
    if (!cancelled) {
      setStatus(error.message || 'Google Drive failed');
      window.opener?.postMessage(
        { type: 'GOOGLE_DRIVE_FILE_SELECTED', error: error.message },
        window.location.origin
      );
      setTimeout(() => window.close(), 2000);
    }
  }
};


    openPicker();



    return () => {

      cancelled = true;

    };


  }, []);



  return (

    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-white
      "
    >

      <div
        className="
          text-center
        "
      >

        <svg
          width="80"
          height="80"
          viewBox="0 0 87 87"
        >

          <path
            d="M43.65 25 29.9 1.2C28.55 2 27.4 3.1 26.6 4.5l-25.4 44A9 9 0 0 0 0 53h27.5z"
            fill="#00ac47"
          />

          <path
            d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l9.25-16A9 9 0 0 0 87 53H59.5z"
            fill="#ea4335"
          />

          <path
            d="M43.65 25 57.4 1.2A9 9 0 0 0 52.9 0H34.4z"
            fill="#00832d"
          />

          <path
            d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
            fill="#2684fc"
          />

          <path
            d="M73.4 26.5 60.7 4.5c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25l16.15 28H87c0-1.55-.4-3.1-1.2-4.5z"
            fill="#ffba00"
          />

        </svg>


        <h1
          className="
            mt-4
            text-lg
            font-semibold
            text-gray-800
          "
        >
          Google Drive
        </h1>


        <p
          className="
            mt-2
            text-sm
            text-gray-500
          "
        >
          {status}
        </p>


      </div>


    </main>

  );

}