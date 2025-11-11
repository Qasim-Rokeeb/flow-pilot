// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AutoDCA {
    address public owner;
    address public agent;
    mapping(address => bool) public delegatedUsers;

    event Delegated(address indexed user, bool status);
    event DCATrade(address indexed user, uint256 amount, uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }

    // user delegates permission to an agent (AI executor)
    function delegateAgent(address _agent) external {
        agent = _agent;
        delegatedUsers[msg.sender] = true;
        emit Delegated(msg.sender, true);
    }

    // user can revoke agent
    function revokeAgent() external {
        delegatedUsers[msg.sender] = false;
        emit Delegated(msg.sender, false);
    }

    // only the agent can call this on behalf of users
    function executeDCA(address user, uint256 amount) external {
        require(msg.sender == agent, "Not authorized agent");
        require(delegatedUsers[user], "Delegation missing");

        // Placeholder: actual swap logic would go here
        emit DCATrade(user, amount, block.timestamp);
    }
}
