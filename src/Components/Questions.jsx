import { useEffect, useRef } from 'react'

function optionClass(i, answer, correct) {
  if (answer === null) {
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'
  }
  if (i === correct) return 'border-teal-600 bg-teal-50'
  if (i === answer) return 'border-rose-500 bg-rose-50'
  return 'border-stone-200 opacity-50'
}

function Question({ question, answer, isLast, hidden, fiftyUsed, dispatch }) {
  const nextRef = useRef(null)

  useEffect(() => {
    if (answer !== null && nextRef.current) {
      nextRef.current.focus()
    }
  }, [answer])

  useEffect(() => {
    function handleKeyDown(e) {
      if (answer !== null) return
      const num = Number(e.key)
      if (
        num >= 1 &&
        num <= question.options.length &&
        !hidden.includes(num - 1)
      ) {
        dispatch({ type: 'answer', option: num - 1 })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [answer, question.options.length, hidden, dispatch])

  let nextLabel = 'Next'
  if (isLast) nextLabel = 'Finish'

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-stone-400">
        {question.topic}
      </p>
      <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>
      <div className="flex flex-col gap-3">
        {question.options.map(
          (option, i) =>
            !hidden.includes(i) && (
              <button
                key={option}
                type="button"
                disabled={answer !== null}
                onClick={() => dispatch({ type: 'answer', option: i })}
                className={
                  'rounded-lg border-2 px-4 py-3 text-left ' +
                  optionClass(i, answer, question.answer)
                }
              >
                <span className="mr-2 font-bold text-stone-400">{i + 1}.</span>
                {option}
              </button>
            ),
        )}
      </div>
      {answer === null && !fiftyUsed && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'fifty' })}
          className="mt-4 cursor-pointer rounded-lg border-2 border-[#8B1C2C] px-4 py-2 font-semibold text-[#8B1C2C] hover:bg-[#F8EDEF]"
        >
          Use 50/50
        </button>
      )}
      {answer !== null && (
        <button
          ref={nextRef}
          type="button"
          onClick={() => dispatch({ type: 'next' })}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#8B1C2C] py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          {nextLabel}
        </button>
      )}
    </div>
  )
}

export default Question