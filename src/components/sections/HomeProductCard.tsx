"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity, ArrowRight, ChartNoAxesCombined, ClipboardCheck,
  FileCheck2, ShieldCheck, WalletCards,
} from "lucide-react";

const productIcons = {
  WalletCards,
  FileCheck2,
  ChartNoAxesCombined,
  ShieldCheck,
  Activity,
  ClipboardCheck,
} as const;

type ProductIconName = keyof typeof productIcons;

interface HomeProductCardProps {
  href: string;
  title: string;
  description: string;
  iconName: ProductIconName;
  index: number;
}

export function HomeProductCard({ href, title, description, iconName, index }: HomeProductCardProps) {
  const reduceMotion = useReducedMotion();
  const Icon = productIcons[iconName];

  return (
    <motion.div
      className="home-product-motion"
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.62, delay: index * 0.075, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      whileTap={{ scale: 0.985 }}
    >
      <Link className="oa-product-card" href={href}>
        <span className="oa-product-icon"><Icon aria-hidden="true" /></span>
        <h3>{title}</h3>
        <small>MEDICAL BILLING &amp; REVENUE CYCLE SUPPORT</small>
        <p>{description}</p>
        <b>Explore service <ArrowRight size={15} aria-hidden="true" /></b>
        <span className="product-card-glow" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}
