const WORDS = {
  // Screen 1, Welcome
  lead: "Let's make money feel a little lighter.",
  breatheIn: "Breathe in",
  breatheOut: "Breathe out",
  ready: "I'm ready",
  skip: "Skip the breath",
  // Screen 6, Your plan. The page picks one opener each time it's made, so it doesn't feel repetitive.
  // Add new ones here. The first one is the favorite.
  openers: [
    { title: "Look at you, making a plan!", label: "Your debt free day is coming", note: "One month at a time, {monthly} toward your cards." },
    { title: "Take a deep breath. You've got a plan.", label: "You'll be debt free in", note: "by putting {monthly} a month toward your cards." },
    { title: "Here's your way forward, one month at a time.", label: "Mark your calendar", note: "That's when you'll be debt free, putting {monthly} a month toward your cards." }
  ],
  notYet: "Your debt free day is on its way",
  notYetNote: "A bit more each month toward your cards will bring the date into view.",
  stepsTitle: "Your steps",
  stepMinimums: "Pay the minimum on every card.",
  // Each step is followed by a moon that marks that card as paid off.
  stepFirst: "Put what's left of the {monthly} on your <b>{card}</b>.",
  paidFirst: "{card}, paid off!",
  stepNext: "Now your <b>{card}</b> gets what's left of the {monthly}.",
  paidNext: "{card}, all done!",
  // Used for the 4th card on, taking turns so the middle steps don't start the same way.
  stepMore: ["After that, what's left of the {monthly} goes to your <b>{card}</b>.", "Next up, your <b>{card}</b> gets what's left of the {monthly}."],
  paidMore: ["{card}, cleared!", "{card}, wrapped up!"],
  stepLast: "Then all {monthly} goes to your <b>{card}</b>.",
  stepOnly: "Put all {monthly} on your <b>{card}</b>.",
  paidLast: "{card}, gone. You're debt free!",
  minimumsTight: ["Your card minimums add up to {minimums} a month. That's {gap} more than the {monthly} you set aside.", "Open Phew and we'll find that {gap} in your spending together."],
  stepTitle: "This month",
  stepText: "After the minimums, <b>{amount}</b> goes to your {card}.",
  next: "Next",
  // Screen 7, Spending plan
  spendingTitle: "Your spending plan is ready!",
  dialKey: "The faint ring is today. The bright arc is the plan.",
  // Phew switches between these.
  freed: ["That's <b>{amount}</b> back in your pocket each month.", "That's <b>{amount}</b> a month to put toward your goals."],
  left: "After your bills and spending, you'll have <b>{amount}</b> left each month.",
  // Screen 8, Saved for next time
  savedTitle: "Your plan is saved!",
  savedSub: "It's here whenever you need it.",
  dayLabel: "Your debt free day",
  againTitle: "Next time",
  again: ["Click your plan to save it on your computer.", "Open a new chat next month.", "Drag your plan into the chat.", "Pick up right where you left off."],
  soonTitle: "Coming soon",
  soon: ["Another way to pay, smallest card first.", "Easy steps for asking your card company for a lower rate."],
  allDone: "All done",
  footer: ["Made with Phew on {date}.", "Saved on your computer, just for you.", "Phew is a friendly helper, not a financial advisor, tax preparer, accountant or lawyer. Its dates and amounts are estimates based on the numbers you share. Your real interest, fees and minimums may differ, so check your statements. For advice about your own situation, please talk with a licensed professional."]
};
