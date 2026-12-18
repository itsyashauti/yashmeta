"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import TextMask from "../animation/TextMask";
import LinkHover from "../animation/LinkHover";
import { footerItems, footernavbarItems } from "@/constants";

export default function Footer() {
	const headline = ["LET'S BUILD SOMETHING", "REMARKABLE"];

	return (
		<footer className="w-full padding-x z-30 relative pt-[64px] pb-[32px] bg-background flex flex-col justify-between rounded-t-[20px] mt-[-20px] border-t border-secondary/10">
			{/* Top CTA Banner */}
			<div className="w-full pb-[48px] border-b border-secondary/15 flex justify-between items-end gap-[32px] sm:flex-col sm:items-start xm:flex-col xm:items-start">
				<div className="max-w-[780px]">
					<p className="small-text font-NeueMontreal uppercase tracking-[0.08em] text-secondary/60 pb-[14px]">
						Next-Reimagined · metaruleX
					</p>
					<h2 className="text-[88px] leading-[76px] lg:text-[72px] lg:leading-[64px] md:text-[58px] md:leading-[52px] sm:text-[46px] sm:leading-[42px] xm:text-[36px] xm:leading-[34px] font-semibold font-FoundersGrotesk text-secondary uppercase">
						<TextMask>{headline}</TextMask>
					</h2>
				</div>

				<div className="flex flex-col items-end gap-[16px] sm:items-start xm:items-start shrink-0">
					<p className="paragraph font-NeueMontreal text-secondary/70 max-w-[300px] text-right sm:text-left xm:text-left">
						Have an idea, product, or brand to launch? Let’s turn it into a digital experience.
					</p>
					<Link
						href="/contact"
						className="group inline-flex items-center gap-[10px] rounded-full bg-secondary text-background px-[24px] py-[13px] paragraph font-medium font-NeueMontreal uppercase tracking-[0.04em] transition-colors duration-300 hover:bg-marquee"
					>
						<span>Start a project</span>
						<ArrowUpRight className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
					</Link>
				</div>
			</div>

			{/* 4-Column Structured Grid */}
			<div className="w-full py-[56px] border-b border-secondary/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-[40px]">
				{/* Column 1: Brand */}
				<div className="flex flex-col justify-between gap-[24px]">
					<div className="flex flex-col gap-[16px]">
						<Link href="/" className="w-fit">
							<Image
								src="/metarulex-logo.png"
								alt="metaruleX logo"
								width={150}
								height={54}
								className="h-auto w-[132px]"
							/>
						</Link>
						<p className="paragraph font-NeueMontreal text-secondary/75 leading-[1.5] max-w-[260px]">
							Digital solutions studio crafting websites, apps, custom software, design, and animation.
						</p>
					</div>
					<div className="inline-flex items-center gap-[8px] w-fit rounded-full border border-secondary/15 bg-white/60 px-[12px] py-[6px]">
						<span className="w-[8px] h-[8px] rounded-full bg-marquee" />
						<span className="small-text font-NeueMontreal font-medium text-secondary/80">
							Available for new projects
						</span>
					</div>
				</div>

				{/* Column 2: Navigation */}
				<div className="flex flex-col gap-[16px]">
					<p className="small-text font-NeueMontreal uppercase tracking-[0.08em] text-secondary/55">
						Navigation
					</p>
					<nav aria-label="Footer navigation" className="flex flex-col gap-y-[10px]">
						{footernavbarItems.map((item) => (
							<LinkHover
								key={item.id}
								title={item.title}
								href={item.href}
								className="before:h-[1px] after:h-[1px] w-fit paragraph font-medium font-NeueMontreal text-secondary capitalize flex flex-col before:bottom-[1px] after:bottom-[1px]"
							/>
						))}
					</nav>
				</div>

				{/* Column 3: Socials */}
				<div className="flex flex-col gap-[16px]">
					<p className="small-text font-NeueMontreal uppercase tracking-[0.08em] text-secondary/55">
						Connect
					</p>
					<div className="flex flex-col gap-y-[10px]">
						{footerItems.map((item) => (
							<LinkHover
								key={item.id}
								title={item.title}
								href={item.href}
								className="before:h-[1px] after:h-[1px] w-fit paragraph font-medium font-NeueMontreal text-secondary capitalize flex flex-col before:bottom-[1px] after:bottom-[1px]"
							/>
						))}
					</div>
				</div>

				{/* Column 4: Studio & Direct Contact */}
				<div className="flex flex-col gap-[16px]">
					<p className="small-text font-NeueMontreal uppercase tracking-[0.08em] text-secondary/55">
						Studio
					</p>
					<address className="not-italic flex flex-col gap-y-[6px] paragraph font-medium font-NeueMontreal text-secondary">
						<span>Nagapur MIDC</span>
						<span>Ahilyanagar – 414111, India</span>
					</address>
					<div className="pt-[8px]">
						<p className="small-text font-NeueMontreal uppercase tracking-[0.08em] text-secondary/55 pb-[6px]">
							Email
						</p>
						<LinkHover
							title="metarulex@gmail.com"
							href="mailto:metarulex@gmail.com"
							className="before:h-[1px] after:h-[1px] w-fit paragraph font-medium font-NeueMontreal text-secondary before:bottom-[-2px] after:bottom-[-2px] transition-colors duration-300 hover:text-marquee"
						/>
					</div>
				</div>
			</div>

			{/* Clean Bottom Bar */}
			<div className="w-full pt-[28px] flex justify-between items-center gap-[16px] sm:flex-col sm:items-start xm:flex-col xm:items-start">
				<p className="small-text font-medium font-NeueMontreal text-secondary/60">
					© metaruleX 2026. All rights reserved.
				</p>
				<div className="flex items-center gap-[24px] sm:gap-[16px] xm:gap-[12px] flex-wrap">
					<span className="small-text font-medium font-NeueMontreal text-secondary/60">
						Ahilyanagar, India
					</span>
					<span className="small-text font-medium font-NeueMontreal text-secondary/40" aria-hidden="true">
						•
					</span>
					<span className="small-text font-medium font-NeueMontreal text-secondary/60">
						Crafted by MRX Team
					</span>
				</div>
			</div>
		</footer>
	);
}
