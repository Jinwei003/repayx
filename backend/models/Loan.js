import mongoose from 'mongoose'

const loanSchema = new mongoose.Schema({
  principal: { type: Number, required: true },
  annualRate: { type: Number, required: true },
  termMonths: { type: Number, required: true },
  startDate: { type: Date, required: true },
  monthlyInstallment: { type: Number },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
})

export default mongoose.model('Loan', loanSchema)