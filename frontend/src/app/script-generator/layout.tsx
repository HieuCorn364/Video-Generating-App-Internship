import type { Metadata } from "next"
import { DashboardLayout } from "@/components/layout/AppLayout"
import { ProtectedRoute } from "@/components/common"

export const metadata: Metadata = {
  title: "Sinh Kịch Bản Video - Generated AI",
  description: "Tạo nội dung mô tả theo cấu trúc hấp dẫn, sinh động cho video",
}

export default function ScriptGeneratorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute>
      <DashboardLayout 
        pageTitle="Video Script Generator"
        pageDescription="Create engaging video content with structured, dynamic descriptions"
        showSidebar={true}
      >
        {children}
      </DashboardLayout>
    </ProtectedRoute>
  )
}