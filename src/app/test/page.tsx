"use client";

import React from "react";
import Modal from "@/components/common/Modal";

export default function Page() {
  const [open, setOpen] = React.useState(true);
  return (
    <div>
      <Modal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
