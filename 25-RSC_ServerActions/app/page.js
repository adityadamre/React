import { Suspense } from 'react';

import fs from 'node:fs/promises';

// import ClientDemo from "@/components/ClientDemo";
// import RSCDemo from "@/components/RSCDemo";
// import DataFetchingDemo from "@/components/DataFetchingDemo";
// import ServerActionsDemo from "@/components/ServerActionsDemo";

// import { ErrorBoundary } from 'next/dist/client/components/error-boundary';
import UsePromiseDemo from "@/components/UsePromiseDemo";

export default async function Home() {
  const fetchUsersPromise = new Promise((resolve, reject) => setTimeout(async () => {
      const data = await fs.readFile('dummy-db.json', 'utf-8');
      const users = JSON.parse(data);
      resolve(users);
      // reject(new Error('Error!'));
    }, 2000)
  );

  return (
    <main>
      {
        /* <ClientDemo>
          <RSCDemo />
        </ClientDemo> */
      }
      {/* <DataFetchingDemo /> */}
      {/* <ServerActionsDemo /> */}

      {/* <ErrorBoundary fallback={<p>Something went wrong...</p>}> */}
        <Suspense fallback={<p>Loading Users...</p>}>
          <UsePromiseDemo usersPromise={fetchUsersPromise} />
        </Suspense>
      {/* </ErrorBoundary> */}
    </main>
  );
}
