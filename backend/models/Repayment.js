import mongoose from 'mongoose'

const repaymentSchema = new mongoose.Schema({
  loanId: { type: mongoose.Schema.Types.ObjectId, ref: 'Loan', required: true },
  amount: { type: Number, required: true },
  date: { type: Date, required: true },
  repaymentHash: { type: String },
  onChain: {
    txHash: { type: String },
    blockNumber: { type: Number },
  },
})

export default mongoose.model('Repayment', repaymentSchema)