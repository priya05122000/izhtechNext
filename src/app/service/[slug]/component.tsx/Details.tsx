"use client"
import { fadeIn } from '@/src/shared/animation/variants';
import { motion } from 'framer-motion';
import styles from "./service.module.css"


interface propValues {
    header: string,
    description: string,
    // izhtech:string
    featuredImagePath: string
}

const Details = ({ description, featuredImagePath, header }: propValues) => {
    return (
        <section>
            <div className="container py-10 mx-auto lg:mx-auto px-5 ">
                <div className="flex flex-col gap-8 lg:flex-row xl:gap-16 md:items-center lg:justify-center">
                    <div className="lg:w-3/6">
                        <motion.img
                            src={featuredImagePath}
                            alt={header || "Service details image"}
                            title={header || "Service details image"}
                            className="w-full rounded-xl"
                            width={1200}
                            height={800}
                            loading="lazy"
                            decoding="async"
                            variants={fadeIn("right", 0.3)}
                            initial="hidden"
                            whileInView="show"
                            exit="hidden"
                        />
                    </div>
                    <motion.div className="lg:w-3/6 md:px-14 lg:px-2" variants={fadeIn("left", 0.3)}
                        initial="hidden"
                        whileInView="show"
                        exit="hidden">
                        {/* <p className="text-xs font-medium tracking-wide">{ izhtech}</p> */}
                        {/* <p className="xl:text-6xl text-4xl font-bold pb-2.5">
                            {header}
                        </p> */}
                        <div className={`${styles["service-description"]}`} dangerouslySetInnerHTML={{ __html: description }}>
                        </div>
                        {/* <p className="text-sm leading-7 tracking-wider text-justify" dangerouslySetInnerHTML={{ __html: description }}>
            </p> */}

                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Details
