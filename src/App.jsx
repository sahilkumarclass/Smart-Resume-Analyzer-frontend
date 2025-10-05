import React, { useMemo, useState } from 'react'
import Hero from './components/Hero.jsx'
import ParserPanels from './components/ParserPanels.jsx'

export default function App() {
    const [error, setError] = useState('')
    const [payload, setPayload] = useState(null)

    const onAnalyze = async (formData) => {
        setError('')
        setPayload(null)
        try {
            const res = await fetch('/api/process', {
                method: 'POST',
                body: formData,
            })
            const contentType = res.headers.get('content-type') || ''
            if (!res.ok) {
                if (contentType.includes('application/json')) {
                    const err = await res.json()
                    throw new Error(err.error || 'Request failed')
                } else {
                    const text = await res.text()
                    throw new Error(text || 'Request failed')
                }
            }
            const data = contentType.includes('application/json') ? await res.json() : null
            setPayload(data)
        } catch (e) {
            setError(e.message || 'Something went wrong')
        }
    }

    return (
        <div className="relative isolate overflow-hidden bg-gray-900 min-h-screen">
            <Hero onAnalyze={onAnalyze} />
            <div className="w-screen h-full pb-8">
                <div className="flex flex-col justify-center items-center text-white">
                    {error ? (
                        <div className="max-w-3xl w-full mb-6 rounded-2xl border border-red-400/40 bg-red-500/10 text-red-200 p-4">
                            <div className="font-semibold">Error</div>
                            <div className="text-sm opacity-90">{error}</div>
                        </div>
                    ) : null}

                    <ParserPanels data={payload} />
                </div>
            </div>
        </div>
    )
}


