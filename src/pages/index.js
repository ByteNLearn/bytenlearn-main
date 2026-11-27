import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Statement from "@/components/Statement";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>ByteNLearn — Build what moves you forward</title>
        <meta
          name="description"
          content="ByteNLearn — digital experiences, software and AI solutions built around your business."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon-logo.png" />
      </Head>

      {/* Hero Section */}
      <Hero />

      {/* Tilted Studio Marquee */}
      <Marquee />

      {/* Services Overview */}
      <Services />

      {/* Selected Work Preview */}
      <Work />

      {/* Studio Philosophy / Statement */}
      <Statement />

      {/* Process Grid */}
      <Process />

      {/* Contact Form Section */}
      <Contact />
    </Layout>
  );
}
