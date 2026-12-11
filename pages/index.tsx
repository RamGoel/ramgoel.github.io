import { PageMeta } from '@/components/PageMeta'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react'
import fs from 'fs'
import matter from 'gray-matter'
import Link from 'next/link'
import moment from 'moment'
import path from 'path'
import { projects } from '@/utils/data'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const workProjects = projects.filter((project) => project.group !== 'conch' && project.preview && !project.hidden)

type Blog = {
    title: string
    date: string
    slug: string
}

const staggerContainer = {
    animate: {
        transition: { staggerChildren: 0.05, delayChildren: 0.1 }
    }
}

const staggerItem = {
    initial: { opacity: 0 },
    animate: {
        opacity: 1,
        transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }
    },
}

type WorkProject = (typeof workProjects)[number]

// Shows a GIF's first frame (drawn to a canvas) until `playing` is true,
// then swaps in the animated GIF.
function PausedGif({ src, playing }: { src: string; playing: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [ready, setReady] = useState(false)
    const [aspect, setAspect] = useState(16 / 9)

    useEffect(() => {
        const img = new window.Image()
        img.onload = () => {
            const canvas = canvasRef.current
            const ctx = canvas?.getContext('2d')
            if (!canvas || !ctx) return
            canvas.width = img.naturalWidth
            canvas.height = img.naturalHeight
            ctx.drawImage(img, 0, 0)
            setAspect(img.naturalWidth / img.naturalHeight)
            setReady(true)
        }
        img.src = src
    }, [src])

    return (
        <span
            style={{ aspectRatio: aspect, width: `min(100cqw, ${aspect} * 100cqh)` }}
            className={`relative block overflow-hidden rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-black/5 transition-[opacity,transform] duration-300 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:ring-white/10 ${ready ? 'opacity-100' : 'opacity-0'}`}
        >
            <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full object-cover" />
            {playing && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            )}
        </span>
    )
}

function ProjectTile({ project }: { project: WorkProject }) {
    const [hovered, setHovered] = useState(false)
    const reduceMotion = useReducedMotion()
    const [name] = project.title.split(' — ')
    const external = project.url?.startsWith('http')
    const tileClass =
        'group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-800/60 dark:focus-visible:ring-neutral-500'
    const hoverProps = {
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        onFocus: () => setHovered(true),
        onBlur: () => setHovered(false),
    }

    const body = project.preview ? (
        <>
            <span className="absolute inset-x-6 bottom-12 top-6 flex sm:inset-x-12 sm:bottom-16 sm:top-12 items-center justify-center [container-type:size]">
                <PausedGif src={project.preview} playing={hovered && !reduceMotion} />
            </span>
            <span className="pointer-events-none absolute bottom-4 left-5 right-5 translate-y-1 truncate text-sm font-medium text-neutral-900 opacity-0 transition duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none dark:text-neutral-100 sm:bottom-5 sm:left-6 sm:right-6 sm:text-base [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                {name}
            </span>
        </>
    ) : (
        <span className="absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            {name}
        </span>
    )

    return (
        <li className="w-[85vw] shrink-0 snap-start sm:w-[34rem]">
            {project.url ? (
                <a
                    href={project.url}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={project.title}
                    className={tileClass}
                    {...hoverProps}
                >
                    {body}
                </a>
            ) : (
                <div
                    tabIndex={project.preview ? 0 : undefined}
                    role={project.preview ? 'img' : undefined}
                    aria-label={project.title}
                    className={tileClass}
                    {...hoverProps}
                >
                    {body}
                </div>
            )}
        </li>
    )
}

// Brand marks from Simple Icons (simpleicons.org, CC0).
const STACK = [
    {
        name: 'Claude',
        role: 'Write & brainstorm',
        tile: 'bg-[#D97757] text-white',
        path: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
    },
    {
        name: 'Claude Design',
        role: 'Design',
        tile: 'bg-[#F0EEE6] text-[#D97757]',
        path: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
    },
    {
        name: 'Claude Code',
        role: 'Build',
        tile: 'bg-neutral-900 text-[#D97757] dark:bg-neutral-800',
        path: 'M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z',
    },
    {
        name: 'Next.js',
        role: 'Build',
        tile: 'bg-black text-white dark:ring-1 dark:ring-white/15',
        path: 'M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z',
    },
    {
        name: 'Vercel',
        role: 'Ship',
        tile: 'bg-black text-white dark:ring-1 dark:ring-white/15',
        path: 'm12 1.608 12 20.784H0Z',
    },
    {
        name: 'Zed',
        role: 'Editor',
        tile: 'bg-[#084CCF] text-white',
        path: 'M2.25 1.5a.75.75 0 0 0-.75.75v16.5H0V2.25A2.25 2.25 0 0 1 2.25 0h20.095c1.002 0 1.504 1.212.795 1.92L10.764 14.298h3.486V12.75h1.5v1.922a1.125 1.125 0 0 1-1.125 1.125H9.264l-2.578 2.578h11.689V9h1.5v9.375a1.5 1.5 0 0 1-1.5 1.5H5.185L2.562 22.5H21.75a.75.75 0 0 0 .75-.75V5.25H24v16.5A2.25 2.25 0 0 1 21.75 24H1.655C.653 24 .151 22.788.86 22.08L13.19 9.75H9.75v1.5h-1.5V9.375A1.125 1.125 0 0 1 9.375 8.25h5.314l2.625-2.625H5.625V15h-1.5V5.625a1.5 1.5 0 0 1 1.5-1.5h13.19L21.438 1.5z',
    },
]

function Stack() {
    return (
        <section className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Stack</h3>
            <ul className="space-y-3">
                {STACK.map((tool) => (
                    <li key={tool.name} className="flex items-center gap-3 text-sm">
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${tool.tile}`}>
                            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                                <path d={tool.path} />
                            </svg>
                        </span>
                        <span className="text-neutral-900 dark:text-neutral-100">{tool.name}</span>
                        <span aria-hidden className="mx-1 flex-1 border-b border-dotted border-neutral-300 dark:border-neutral-700" />
                        <span className="text-neutral-500 dark:text-neutral-400">{tool.role}</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

// Lines the first card up with the text column (max-w-2xl, px-5) while letting
// the row run to the edges of the viewport.
const COLUMN_INSET = 'max(1.25rem, calc((100vw - 42rem) / 2 + 1.25rem))'

function ProjectCarousel() {
    const listRef = useRef<HTMLUListElement>(null)
    const [canPrev, setCanPrev] = useState(false)
    const [canNext, setCanNext] = useState(true)

    const updateEdges = () => {
        const list = listRef.current
        if (!list) return
        setCanPrev(list.scrollLeft > 4)
        setCanNext(list.scrollLeft + list.clientWidth < list.scrollWidth - 4)
    }

    useEffect(() => {
        updateEdges()
        window.addEventListener('resize', updateEdges)
        return () => window.removeEventListener('resize', updateEdges)
    }, [])

    const scrollByCard = (direction: 1 | -1) => {
        const list = listRef.current
        const card = list?.querySelector('li')
        if (!list || !card) return
        list.scrollBy({ left: direction * (card.clientWidth + 16), behavior: 'smooth' })
    }

    const arrowClass =
        'flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 disabled:pointer-events-none disabled:opacity-40 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Things I&apos;ve Built</h3>
                <div className="flex gap-2">
                    <button type="button" aria-label="Previous project" onClick={() => scrollByCard(-1)} disabled={!canPrev} className={arrowClass}>
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label="Next project" onClick={() => scrollByCard(1)} disabled={!canNext} className={arrowClass}>
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
            <ul
                ref={listRef}
                onScroll={updateEdges}
                style={{ paddingInline: COLUMN_INSET, scrollPaddingInline: COLUMN_INSET }}
                className="relative left-1/2 flex w-screen -translate-x-1/2 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {workProjects.map((project) => (
                    <ProjectTile key={project.id + project.title} project={project} />
                ))}
            </ul>
        </section>
    )
}

export default function Home({ blogs = [] }: { blogs: Blog[] }) {
    return (
        <>
            <PageMeta
                title="Ram's Space"
                description="Frontend engineer at Sarvam AI. Design systems, SDKs, and voice agents."
                path="/"
                ogSlug="default"
                appendSiteName={false}
            />
            <div className="min-h-screen flex justify-center overflow-x-clip">
                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="w-full max-w-2xl px-5 py-6 lg:py-16 flex flex-col items-center"
                >
                    {/* Left column */}
                    <div className="space-y-6 w-full">
                        {/* Photo */}
                        <div className="flex flex-col gap-6">
                            <figure className="relative aspect-[2/1] w-full overflow-hidden rounded-3xl bg-neutral-100 dark:bg-neutral-900">
                                <Image
                                    src="/ram-hero.jpg"
                                    alt="Ram Goel"
                                    fill
                                    sizes="(min-width: 672px) 632px, 100vw"
                                    className="object-cover object-[50%_40%]"
                                    priority
                                />
                            </figure>
                        </div>

                        {/* About */}
                        <motion.div variants={staggerItem} className="space-y-5">
                            <div className="space-y-4 text-sm">
                                <p className="text-neutral-600 dark:text-neutral-400 leading-loose">
                                    <span className="text-neutral-900 dark:text-neutral-100">Hey, I&apos;m Ram Goel.</span>{' '}
                                    Currently at{' '}
                                    <a href="https://sarvam.ai" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        Sarvam
                                    </a>
                                    {' '}building interfaces for agents. Previously sole engineer at{' '}
                                    <a href="https://getconch.ai" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        Conch AI
                                    </a>
                                    {' '}(acquired), and SEO/performance at{' '}
                                    <a href="https://animall.in" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        Animall
                                    </a>
                                    {' '}for 100K+ daily users.
                                </p>
                                <p className="text-neutral-600 dark:text-neutral-400 leading-loose">
                                    At Sarvam I&apos;ve worked across voice agents, TypeScript SDKs &amp; embeds, and Tatva, our design system. Shipped 14 releases in 14 days for the India AI Summit, and helped cut voice agent creation from days to under 10 minutes, now live on{' '}
                                    <a href="https://indus.sarvam.ai" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        Indus
                                    </a>
                                    .
                                </p>
                                <p className="text-neutral-600 dark:text-neutral-400 leading-loose">
                                    Based in Bengaluru. Outside work I build side projects and write about what I learn along the way.
                                </p>
                                <p className="text-neutral-600 dark:text-neutral-400 leading-loose">
                                    <a href="https://github.com/RamGoel" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        GitHub
                                    </a>
                                    {' '}&middot;{' '}
                                    <a href="https://x.com/theRamGoel" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        Twitter
                                    </a>
                                    {' '}&middot;{' '}
                                    <a href="https://linkedin.com/in/ramgoel" target="_blank" rel="noopener noreferrer" className="slide-underline text-neutral-900 dark:text-neutral-100">
                                        LinkedIn
                                    </a>
                                </p>
                            </div>
                        </motion.div>

                        {/* Things I&apos;ve Built */}
                        <motion.div variants={staggerItem} className="pt-8">
                            <ProjectCarousel />
                        </motion.div>

                        {/* Stack */}
                        <motion.div variants={staggerItem} className="pt-8">
                            <Stack />
                        </motion.div>

                        {/* Writings */}
                        <motion.div variants={staggerItem} className="space-y-4 pt-8">
                            <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Writings</h3>
                            <ul className="group/list space-y-3">
                                {blogs.map((blog) => (
                                    <li key={blog.slug} className="transition duration-200 ease-out group-hover/list:opacity-40 group-hover/list:blur-[1.5px] group-focus-within/list:opacity-40 group-focus-within/list:blur-[1.5px] hover:!opacity-100 hover:!blur-none focus-within:!opacity-100 focus-within:!blur-none motion-reduce:transition-none">
                                        <Link
                                            href={`/blog/${blog.slug}`}
                                            className="group flex items-center gap-3 text-sm"
                                        >
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 transition-colors group-hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-400 dark:group-hover:text-neutral-100">
                                                <FileText aria-hidden className="h-3.5 w-3.5" />
                                            </span>
                                            <span className="min-w-0 truncate text-neutral-900 dark:text-neutral-100">
                                                {blog.title}
                                            </span>
                                            <span aria-hidden className="mx-1 min-w-4 flex-1 border-b border-dotted border-neutral-300 dark:border-neutral-700" />
                                            <span className="shrink-0 text-neutral-500 dark:text-neutral-400">{blog.date}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                </motion.div>
            </div>
        </>
    )
}

export const getStaticProps = async () => {
    const blogsDir = path.join(process.cwd(), 'blogs')

    if (!fs.existsSync(blogsDir)) {
        return { props: { blogs: [] } }
    }

    const fileNames = fs.readdirSync(blogsDir)
    const blogs = fileNames
        .map((fileName) => {
            const filePath = path.join(blogsDir, fileName)
            const blog = fs.readFileSync(filePath, 'utf8')
            const { data } = matter(blog)

            return {
                title: data.title as string,
                date: moment(data.date).format('DD MMM, YYYY'),
                rawDate: data.date as string,
                slug: fileName.replace('.md', ''),
                ignore: Boolean(data.ignore),
            }
        })
        .filter((blog) => !blog.ignore)
        .sort((a, b) => moment(b.rawDate).diff(moment(a.rawDate)))
        .map(({ title, date, slug }) => ({ title, date, slug }))

    return { props: { blogs } }
}
