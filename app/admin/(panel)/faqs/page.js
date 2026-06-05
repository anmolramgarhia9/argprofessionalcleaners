"use client";

import CollectionEditor from "../CollectionEditor";

export default function FaqsAdmin() {
  return (
    <CollectionEditor
      collection="faqs"
      title="FAQ"
      subtitle="Manage the questions shown on the FAQ page and homepage."
      fields={[
        { key: "question", label: "Question" },
        { key: "answer", label: "Answer", type: "textarea" },
      ]}
    />
  );
}
