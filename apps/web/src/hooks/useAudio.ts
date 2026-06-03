
export interface Options {
    rate?: number //语速0-1
    volume?: number //音量0-1
    pitch?: number //音调0-2
    lang?: string //语言
}
let instance: SpeechSynthesisUtterance | null = null
let lastOptions: Options | null = null

const getInstance = (options: Options) => {
    if(!instance) {
        instance = new SpeechSynthesisUtterance()
    }
    const opts = { rate: .7, volume: 1, pitch: 1, lang: 'en-US', ...options }
    if (!lastOptions || opts.rate !== lastOptions.rate || opts.volume !== lastOptions.volume || opts.pitch !== lastOptions.pitch || opts.lang !== lastOptions.lang) {
        instance.rate = opts.rate
        instance.volume = opts.volume
        instance.pitch = opts.pitch
        instance.lang = opts.lang
        lastOptions = opts
    }
    return instance
}

export const useAudio = (options: Options) => {
    const pronounce = getInstance(options)
    const synth = window.speechSynthesis
    if (!synth) return { playAudio: () => {} }

    const playAudio = (word: string) => {
        synth.cancel()
        pronounce.text = word
        synth.speak(pronounce)
    }
    return { playAudio }
}
