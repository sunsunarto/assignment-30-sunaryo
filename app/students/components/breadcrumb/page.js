"use client"
import { Breadcrumb } from "antd"
import { HomeOutlined, UserOutlined } from "@ant-design/icons"
import { useRouter } from "next/navigation"

function BreadcrumbNav() {
  const router = useRouter()

  return (
    <Breadcrumb className="mb-4">
      <Breadcrumb.Item onClick={() => router.push("/")} className="cursor-pointer">
        <HomeOutlined /> Home
      </Breadcrumb.Item>
      <Breadcrumb.Item onClick={() => router.push("students/advanced-crud")} className="cursor-pointer">
        <UserOutlined /> Students
      </Breadcrumb.Item>
      <Breadcrumb.Item>Detail</Breadcrumb.Item>
    </Breadcrumb>
  )
}

export default BreadcrumbNav
