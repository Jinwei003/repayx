// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract RepaymentLogger {
    event RepaymentLogged(bytes32 indexed repaymentHash, address indexed user, uint256 timestamp);

    function logRepayment(bytes32 repaymentHash) external {
        emit RepaymentLogged(repaymentHash, msg.sender, block.timestamp);
    }
}