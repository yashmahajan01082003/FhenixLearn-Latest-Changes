import React from 'react';

export default function ClaudeGuide() {
    return (
        <div className="min-h-screen bg-[#011623] text-slate-100 px-6 py-8 lg:px-10">
            <div className="mx-auto max-w-5xl space-y-10">
                <div className="space-y-4">
                    <p className="text-xs uppercase tracking-[0.4em] text-[#0AD9DC]/70">Claude Companion</p>
                    <h1 className="text-4xl font-semibold text-white">Using Claude Effectively with Fhenix Learn</h1>
                    <p className="text-slate-300 max-w-3xl leading-8">
                        This page helps you ask smarter questions and use Claude as a study partner for the Fhenix Learn curriculum. Keep your prompts grounded in the lesson, the contract code, and the sandbox checks that the app gives you.
                    </p>
                </div>

                <section className="rounded-3xl border border-white/10 bg-[#07131b] p-8 shadow-lg shadow-black/20">
                    <h2 className="text-2xl font-semibold text-white mb-4">1. What to tell Claude first</h2>
                    <div className="space-y-4 text-slate-300 leading-7">
                        <p>The best help comes from short prompts that include the lesson name, the page you are on, and the exact problem you are facing.</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-300">
                            <li><strong>Name the lesson:</strong> say “Module 5, Lesson 2” or “Encrypted Branching simulator.”</li>
                            <li><strong>Mention the file or contract:</strong> include `PrivateVoting.sol`, `HiddenValue.sol`, or the sandbox challenge title.</li>
                            <li><strong>Show the error:</strong> copy the validation message, console output, or failing assertion from the app.</li>
                            <li><strong>Describe what you already tried:</strong> this helps Claude avoid repeating unhelpful suggestions.</li>
                        </ul>
                        <div className="rounded-3xl border border-[#0AD9DC]/15 bg-[#0A2634] p-4 text-slate-300">
                            <p className="font-semibold text-white mb-2">Example context</p>
                            <p className="text-sm leading-6">I am on the Module 4 lesson about encrypted contracts. The sandbox says `FHE.asEuint8` is missing in my contract, and I have already declared `stored` as an `Euint8` field. What one change should I make so the validator passes?</p>
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl border border-white/10 bg-[#07131b] p-8 shadow-lg shadow-black/20">
                    <h2 className="text-2xl font-semibold text-white mb-4">2. How to ask the right question</h2>
                    <div className="space-y-4 text-slate-300 leading-7">
                        <p>Claude works best when your request is focused and tied to a specific course concept or code behavior.</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-300">
                            <li><strong>Ask for the smallest fix:</strong> “What line should I change?” instead of “Fix my contract.”</li>
                            <li><strong>Ask for a concept check:</strong> “What does `allowSender(handle)` do differently from `allowThis(handle)`?”</li>
                            <li><strong>Use lesson vocabulary:</strong> mention “encrypted branching”, “FHE operations”, “contract authorization”, or “module badge logic”.</li>
                            <li><strong>Keep the model honest:</strong> ask Claude to explain why it recommends each change.</li>
                        </ul>
                        <div className="grid gap-4 lg:grid-cols-3">
                            <div className="rounded-3xl border border-[#0AD9DC]/15 bg-[#0A2634] p-5">
                                <p className="font-semibold text-white mb-3">Inspect a lesson goal</p>
                                <code className="block whitespace-pre-wrap rounded bg-slate-900 px-3 py-3 text-sm text-[#A5F4FC]">I am on Module 3, the lesson that explains encrypted storage. What is the one rule I must remember before calling `FHE.encrypt` on contract data?</code>
                            </div>
                            <div className="rounded-3xl border border-[#0AD9DC]/15 bg-[#0A2634] p-5">
                                <p className="font-semibold text-white mb-3">Debug a sandbox failure</p>
                                <code className="block whitespace-pre-wrap rounded bg-slate-900 px-3 py-3 text-sm text-[#A5F4FC]">The sandbox validator says my contract cannot compile because `stored` is not allowed in the current state. I am on the encrypted branching challenge. What small code change fixes that?</code>
                            </div>
                            <div className="rounded-3xl border border-[#0AD9DC]/15 bg-[#0A2634] p-5">
                                <p className="font-semibold text-white mb-3">Verify a technical difference</p>
                                <code className="block whitespace-pre-wrap rounded bg-slate-900 px-3 py-3 text-sm text-[#A5F4FC]">Explain the difference between `Euint8` and `InEuintX` in this course, and when each one should be used.</code>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl border border-white/10 bg-[#07131b] p-8 shadow-lg shadow-black/20">
                    <h2 className="text-2xl font-semibold text-white mb-4">3. When to use Claude in Fhenix Learn</h2>
                    <div className="space-y-4 text-slate-300 leading-7">
                        <ul className="list-disc list-inside space-y-2 text-slate-300">
                            <li>Use Claude for understanding the lesson concept before writing code.</li>
                            <li>Use it to compare two contract patterns or explain the meaning of a validator error.</li>
                            <li>Use it to check your reasoning after a sandbox failure.</li>
                            <li>Avoid using it to generate entire solutions for lessons — the app is designed for hands-on practice.</li>
                        </ul>
                        <div className="rounded-3xl border border-[#0AD9DC]/15 bg-[#0A2634] p-4 text-slate-300">
                            <p className="font-semibold text-white mb-2">Good rule</p>
                            <p className="text-sm leading-6">If Claude’s answer is longer than a few sentences, ask it to shrink the response and point to the exact lesson rule it is applying.</p>
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl border border-white/10 bg-[#07131b] p-8 shadow-lg shadow-black/20">
                    <h2 className="text-2xl font-semibold text-white mb-4">4. Verify before you accept it</h2>
                    <div className="space-y-4 text-slate-300 leading-7">
                        <ul className="list-disc list-inside space-y-2 text-slate-300">
                            <li>Run the lesson checks again after applying any suggested change.</li>
                            <li>Confirm that the fix matches the current module’s topic, not just the immediate error.</li>
                            <li>Keep the lesson outcome in mind: does the change help you learn the FHE concept or just make the validator pass?</li>
                            <li>When possible, ask Claude “Why is this the best fix?” and compare answers to the app’s feedback.</li>
                        </ul>
                        <p className="text-slate-400">Use Claude to support your thinking, then trust the Fhenix Learn workflow and validator checks as the final answer.</p>
                    </div>
                </section>
            </div>
        </div>
    );
}
