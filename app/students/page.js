"use client"
import React from "react"
import { Button } from "antd"
import Link from "next/link"

function Student() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Link href="/students/advanced-crud" passHref>
        <Button type="primary" className="px-6 py-2 rounded-lg shadow-md">
          Go to the Table
        </Button>
      </Link>
    </div>
  )
}

export default Student
