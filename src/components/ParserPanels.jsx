import React, { useMemo } from 'react'

function escapeHTML(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
}

function generateHTML(data) {
    let html = ''
    let index = 1
    for (const key in data) {
        if (!Object.prototype.hasOwnProperty.call(data, key)) continue
        if (key === 'ats') continue
        if (isFinite(key)) {
            html += '<p><strong>' + (parseInt(key) + 1) + ':</strong> '
        } else {
            html += '<p><strong>' + key + ':</strong> '
        }
        if (typeof data[key] === 'object' && data[key] !== null) {
            html += generateHTML(data[key])
        } else {
            html += escapeHTML(data[key])
        }
        html += '</p>'
        index++
    }
    return html
}

function ATSPanel({ ats }) {
    if (!ats) {
        return <p className="text-gray-400">Provide a job description to see ATS score.</p>
    }
    const list = (items) => {
        if (!items || !items.length) return <p className="text-gray-400">None</p>
        return (
            <ul>
                {items.map((i, idx) => (
                    <li key={idx} className="ml-4 list-disc">{i}</li>
                ))}
            </ul>
        )
    }
    return (
        <div>
            <div className="mb-4"><span className="text-5xl font-bold text-blue-400">{ats.score ?? '—'}</span><span className="ml-2 text-gray-400">/ 100</span></div>
            <div className="mb-3">
                <strong>Missing keywords</strong>
                {list(ats.missing_keywords)}
            </div>
            <div className="mb-3">
                <strong>Strengths</strong>
                {list(ats.strengths)}
            </div>
            <div className="mb-3">
                <strong>Recommendations</strong>
                {list(ats.recommendations)}
            </div>
        </div>
    )
}

export default function ParserPanels({ data }) {
    const dictionaryHTML = useMemo(() => {
        if (!data) return ''
        return generateHTML(data)
    }, [data])

    return (
        <div className=" ">
            <div className="max-w-7xl grid grid-cols-1 gap-6 lg:grid-cols-3 w-full">
                <div className="lg:col-span-2 border border-white/20 rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-4">Parsed Resume</h2>
                    <div id="dictionaryValues" className="text-gray-200" dangerouslySetInnerHTML={{ __html: dictionaryHTML }} />
                </div>
                <div className="border border-white/20 rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-4">ATS Match</h2>
                    <div id="atsPanel" className="text-gray-200">
                        <ATSPanel ats={data?.ats} />
                    </div>
                </div>
            </div>
        </div>
    )
}


