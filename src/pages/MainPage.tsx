import React from "react";

export default function MainPage() {
  return (
    <>
      <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
        <h1 className="text-3xl font-bold mb-4">Welcome to the Main Page</h1>
        <p className="text-lg text-center">
          This is the main landing page of the application. Use the navigation
          to sign in or register.
        </p>
      </div>
    </>
  );
}
