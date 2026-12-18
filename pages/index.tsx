import { PageMeta } from '@/components/PageMeta'
import { motion } from 'framer-motion'
import fs from 'fs'
import matter from 'gray-matter'
import Link from 'next/link'
import moment from 'moment'
import path from 'path'
import { interactions, projects, xWritings } from '@/utils/data'
import Image from 'next/image'

const workProjects = projects.filter((project) => project.group !== 'conch' && !project.hidden && (project.preview || project.home))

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

const STACK_DECK = STACK.filter((tool) => tool.name !== 'Claude Design')
const DECK_TILT = ['-rotate-6', '-rotate-3', 'rotate-0', 'rotate-3', 'rotate-6'] as const

function Stack() {
    const others = STACK_DECK.length - 1

    return (
        <div className="flex items-center gap-2.5">
            <ul
                aria-label="Stack: Claude, Claude Code, Next.js, Vercel, Zed"
                className="flex items-end py-1"
            >
                {STACK_DECK.map((tool, i) => (
                    <li
                        key={tool.name}
                        title={`${tool.name}: ${tool.role}`}
                        className={`relative origin-bottom ${i > 0 ? '-ml-2' : ''} ${DECK_TILT[i]}`}
                        style={{ zIndex: STACK_DECK.length - i }}
                    >
                        <span className={`flex h-6 w-6 items-center justify-center rounded-md shadow-[0_3px_8px_rgba(0,0,0,0.12)] ring-1 ring-black/10 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 motion-reduce:transition-none dark:ring-white/10 ${tool.tile}`}>
                            <svg aria-hidden viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
                                <path d={tool.path} />
                            </svg>
                        </span>
                    </li>
                ))}
            </ul>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                I use <span className="text-neutral-900 dark:text-neutral-100">Claude</span>
                {' '}+ {others} others
            </p>
        </div>
    )
}


function ProjectList() {
    return (
        <section className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Things I&apos;ve Built</h3>
            <VideoGrid />
            <ul className="grid grid-cols-1 sm:grid-cols-2">
                {workProjects.map((project, i) => {
                    const lastRowStart = workProjects.length - (workProjects.length % 2 === 0 ? 2 : 1)
                    const isLeft = i % 2 === 0
                    const isLast = i === workProjects.length - 1
                    return (
                        <li
                            key={project.id + project.title}
                            className={[
                                'py-3 text-sm',
                                'border-dotted border-neutral-300/20 dark:border-neutral-500/20',
                                isLeft ? 'sm:border-r sm:pr-6' : 'sm:pl-6',
                                isLast ? '' : 'border-b',
                                i >= lastRowStart ? 'sm:border-b-0' : 'sm:border-b',
                            ].join(' ')}
                        >
                            <p className="text-neutral-900 dark:text-neutral-100">{project.title}</p>
                            {project.content ? (
                                <p className="mt-0.5 text-neutral-500 dark:text-neutral-400">{project.content}</p>
                            ) : null}
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

function VideoGrid() {
    return (
        <ul className="grid grid-cols-3 gap-1.5">
            {interactions.slice(0, 3).map((item) => (
                <li key={item.id}>
                    <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative block overflow-hidden bg-neutral-100 ring-1 ring-black/5 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-900 dark:ring-white/10 dark:focus-visible:ring-neutral-500"
                    >
                        <video
                            src={item.preview}
                            poster={item.poster}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="aspect-video w-full object-cover"
                        />
                        <span className="sr-only">{item.title}</span>
                    </a>
                </li>
            ))}
        </ul>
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
                    className="w-full max-w-[46.2rem] px-5 py-6 lg:py-16 flex flex-col items-center"
                >
                    {/* Left column */}
                    <div className="space-y-6 w-full">
                        <div>
                            <figure className="relative aspect-[2/1] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                                <Image
                                    src="/ram-hero.jpg"
                                    alt="Ram Goel"
                                    fill
                                    sizes="(min-width: 739px) 739px, 100vw"
                                    className="object-cover object-[50%_40%]"
                                    priority
                                />
                                <span className="absolute left-1 top-1 z-10 bg-white px-1.5 py-1 text-[10px] font-normal leading-none text-neutral-800 shadow-sm">
                                    Chokramudi Peak, Kerala, India
                                </span>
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
                                    Based in Bengaluru. Outside work I build side projects and write about what I learn along the way.
                                </p>
                                <div className="flex items-center justify-end gap-4">
                                    <p className="mr-auto text-neutral-600 dark:text-neutral-400 leading-loose">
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
                                    <Stack />
                                </div>
                            </div>
                        </motion.div>

                        {/* Things I&apos;ve Built */}
                        <motion.div variants={staggerItem} className="pt-8">
                            <ProjectList />
                        </motion.div>

                        {/* Writings */}
                        <motion.div variants={staggerItem} className="space-y-4 pt-8">
                            <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Writings</h3>
                            <ul className="group/list space-y-3">
                                {xWritings.map((piece) => (
                                    <li key={piece.url} className="transition duration-200 ease-out group-hover/list:opacity-40 group-hover/list:blur-[1.5px] group-focus-within/list:opacity-40 group-focus-within/list:blur-[1.5px] hover:!opacity-100 hover:!blur-none focus-within:!opacity-100 focus-within:!blur-none motion-reduce:transition-none">
                                        <a
                                            href={piece.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center gap-3 text-sm"
                                        >
                                            <span className="min-w-0 truncate text-neutral-900 dark:text-neutral-100">
                                                {piece.title}
                                            </span>
                                            <span aria-hidden className="mx-1 min-w-4 flex-1 border-b border-dotted border-neutral-300 dark:border-neutral-700" />
                                            <span className="shrink-0 text-neutral-500 dark:text-neutral-400">{piece.date}</span>
                                        </a>
                                    </li>
                                ))}
                                {blogs.map((blog) => (
                                    <li key={blog.slug} className="transition duration-200 ease-out group-hover/list:opacity-40 group-hover/list:blur-[1.5px] group-focus-within/list:opacity-40 group-focus-within/list:blur-[1.5px] hover:!opacity-100 hover:!blur-none focus-within:!opacity-100 focus-within:!blur-none motion-reduce:transition-none">
                                        <Link
                                            href={`/blog/${blog.slug}`}
                                            className="group flex items-center gap-3 text-sm"
                                        >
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
