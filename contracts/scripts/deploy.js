import { ethers } from "hardhat"

async function main() {
  const Logger = await ethers.getContractFactory("RepaymentLogger")
  const logger = await Logger.deploy()
  await logger.waitForDeployment()

  const Token = await ethers.getContractFactory("RPXToken")
  const token = await Token.deploy()
  await token.waitForDeployment()
}

main().catch((e) => {
  process.exitCode = 1
})