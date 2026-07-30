// "use client";
// import { Container, Text } from "@/components/common/layout";
// // Adjust import path to your Text component
// export default function Homepage() {
//   return (
//     <Container className="py-8">
//       {/* 1. TITLE: Hero / Main Page Title */}
//       <header className="my-6 space-y-4 text-center">
//         <Text as="h1" variant="title">
//           Build Faster with Ready Components
//         </Text>
//         {/* Using SUBTITLE directly under TITLE with brand color */}
//         <Text as="p" variant="subtitle" color="brand">
//           Designed for performance, accessible by default.
//         </Text>
//       </header>
//       {/* Main content body */}
//       <div className="border-border bg-card space-y-6 rounded-2xl border p-6">
//         {/* 2. SUBTITLE: Section Header */}
//         <Text as="h2" variant="subtitle">
//           Core Features
//         </Text>
//         {/* 3. DESCRIPTION: Standard Body Text */}
//         <Text as="p" variant="description">
//           Our component library provides a unified typography system that
//           enforces visual hierarchy while letting developers choose the right
//           semantic tags for SEO and accessibility.
//         </Text>
//         <div className="grid gap-4 pt-2 md:grid-cols-2">
//           {/* Feature 1 */}
//           <div className="border-border/60 rounded-lg border p-4">
//             {/* 4. HEADING: Subsection / Card Title */}
//             <Text as="h3" variant="heading">
//               Type-Safe Variants
//             </Text>
//             <Text as="p" variant="description" color="muted" className="mt-1">
//               Catch hierarchy bugs at compile time with Class Variance
//               Authority.
//             </Text>
//           </div>
//           {/* Feature 2 */}
//           <div className="border-border/60 rounded-lg border p-4">
//             <Text as="h3" variant="heading">
//               Built-in i18n Support
//             </Text>
//             <Text as="p" variant="description" color="muted" className="mt-1">
//               String literals automatically map to localized dictionary entries.
//             </Text>
//           </div>
//         </div>
//       </div>
//       {/* 5. FOOTNOTE: Caption / Meta Information */}
//       <footer className="border-border flex items-center justify-between border-t pt-4">
//         <Text as="span" variant="footnote">
//           Last updated: July 2026
//         </Text>
//         <Text as="span" variant="footnote" color="muted">
//           v2.4.0 • All rights reserved
//         </Text>
//       </footer>
//     </Container>
//   );
// }
import React from "react";

import { Container } from "@/components/common/layout";

const page = () => {
  return <Container>helloworld</Container>;
};

export default page;
