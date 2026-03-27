"use client"
import Link from "next/link";
import { urlFor } from "@/sanity/lib/sanity";
import Image from "next/image";
import { useState } from "react";


export default function BlogList({ posts }) {

    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('all')

    //get unique categories from posts
    const categories = ["all", ...new Set(posts.map(post => post.category))]

    //filter posts based on search and category
    const filtered = posts.filter(post => {
        const matchSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(search.toLowerCase())
        const matchCategory = activeCategory === 'all' || post.category === activeCategory
        return matchSearch && matchCategory
    })

    return (
        <section className="py-24">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-sm font-medium tracking-widest uppercase text-orange-500">
                        Our Blog
                    </span>
                    <h1 className="text-5xl font-bold text-black mt-3 mb-4">
                        Latest Insights
                    </h1>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Thoughts, tutorials and insights from the QA team.
                    </p>
                </div>

                {/* Search */}
                <div className="max-w-xl mx-auto mb-10">
                    <input
                        type="text"
                        placeholder="Search articles..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-orange-500 text-gray-800 bg-white shadow-sm"
                    />
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-3 justify-center mb-16">
                    {categories.map(cat => (
                        <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-200
                            ${activeCategory === cat
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                        {cat}
                        </button>
                    ))}
                </div>

                {/* Posts Grid */}
                {filtered.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    No posts found. Try a different search.
                </div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {filtered.map((post) => (
                    <Link
                        href={`/blog/${post.slug}`}
                        key={post.slug}
                        className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-500 hover:shadow-lg transition-all duration-300"
                    >
                        {/* Image */}
                        {post.coverImage && (
                        <div className="relative aspect-[16/9] overflow-hidden">
                            <Image
                            src={urlFor(post.coverImage).width(800).url()}
                            alt={post.title}
                            fill
                            style={{ objectFit: 'cover' }}
                            className="group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        )}

                        {/* Content */}
                        <div className="p-6">
                        <span className="text-xs font-medium uppercase tracking-widest text-orange-500">
                            {post.category}
                        </span>
                        <h2 className="text-xl font-bold text-black mt-2 mb-3 group-hover:text-orange-500 transition-colors line-clamp-2">
                            {post.title}
                        </h2>
                        <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                            {post.excerpt}
                        </p>
                        <div className="text-xs text-gray-400">
                            {new Date(post.publishedAt).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                            })}
                        </div>
                        </div>
                    </Link>
                    ))}
                </div>
                )}


            </div>
        </section>
    )
}
