"use client";

import React from 'react'

const ErrorComponent = (error:Error, reset:any) => {
  return (
    <div>
      <h1>Error</h1>
      <h1>Erorr:::::{error.message}</h1>
    </div>
  )
}

export default ErrorComponent