interface JourneyHintProps {
  message?: string
}

export default function JourneyHint({ 
  message = "Choose where you are today — you can always move forward later." 
}: JourneyHintProps) {
  return (
    <div className="bg-cream/50 border border-roasted-gold/30 rounded-lg px-4 py-3 text-center">
      <p className="text-sm text-stone-700 italic">
        {message}
      </p>
    </div>
  )
}
