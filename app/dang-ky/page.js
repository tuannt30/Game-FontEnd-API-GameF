"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DangKyPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dang-nhap");
  }, [router]);

  return null;
}