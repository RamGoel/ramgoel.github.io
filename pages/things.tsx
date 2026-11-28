import { PageMeta } from '@/components/PageMeta'
import styles from '@/styles/things.module.css'
import { things, wishlist, type Thing } from '@/utils/things'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

const fadeUp = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.3, 1, 0.4, 1] } },
}

function ThingCard({ thing, priority }: { thing: Thing; priority?: boolean }) {
    const stageVars = {
        '--h': thing.size ?? 170,
        '--ratio': thing.width / thing.height,
        '--ground': `${thing.ground ?? 82}%`,
    } as CSSProperties

    return (
        <li className={styles.item}>
            <div className={styles.card}>
                <span className={styles.stage} style={stageVars}>
                    <span className={styles.floor} aria-hidden />
                    <span className={styles.object}>
                        <Image
                            src={thing.image}
                            alt={`${thing.brand} ${thing.name}`}
                            width={thing.width}
                            height={thing.height}
                            draggable={false}
                            priority={priority}
                            className={styles.photo}
                        />
                    </span>
                </span>
                <span className={styles.caption}>
                    <span className={styles.name}>{thing.name}</span>
                    <span className={styles.meta}>
                        <span>{thing.brand}</span>
                        {thing.note && (
                            <>
                                <i> · </i>
                                <span>{thing.note}</span>
                            </>
                        )}
                    </span>
                </span>
            </div>
        </li>
    )
}

export default function ThingsPage() {
    return (
        <>
            <PageMeta title="Things" description="Things I use and like." path="/things" ogSlug="things" />
            <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-6 lg:px-7 lg:pt-16">
                <Link
                    href="/"
                    className="group mb-10 flex w-fit items-center gap-1 text-sm text-neutral-400 transition-colors duration-200 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
                >
                    <svg
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                </Link>

                <motion.h1 variants={fadeUp} initial="initial" animate="animate" className={styles.title}>
                    Things I own!!!
                </motion.h1>

                <ul className={styles.shelf}>
                    {things.map((thing, i) => (
                        <ThingCard key={`${thing.brand}-${thing.name}`} thing={thing} priority={i < 4} />
                    ))}
                </ul>

                {wishlist.length > 0 && (
                    <section className={styles.wishlist}>
                        <h2 className={styles.title}>Wishlist</h2>
                        <ul className={styles.shelf}>
                            {wishlist.map((thing) => (
                                <ThingCard key={`${thing.brand}-${thing.name}`} thing={thing} />
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </>
    )
}
