// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface ITeleporterReceiver {
    function receiveTeleporterMessage(bytes32 sourceBlockchainID, address originSenderAddress, bytes memory message) external;
}

interface ITeleporterMessenger {
    function sendMessage(bytes32 destinationBlockchainID, address destinationAddress, bytes memory message) external;
}

contract StormLeaderboard is ITeleporterReceiver {
    ITeleporterMessenger public immutable teleporterMessenger;

    struct Player {
        uint256 score;
        uint256 lastUpdate;
    }

    mapping(address => Player) public players;
    address[] public leaderboard;
    uint256 public constant ENTRY_FEE = 0.01 ether; // Example fee in AVAX, but since bridged, adjust

    event ScoreUpdated(address player, uint256 score);
    event EntryReceived(address player, uint256 fee);

    constructor(address _teleporterMessenger) {
        teleporterMessenger = ITeleporterMessenger(_teleporterMessenger);
    }

    // Function to receive teleporter message from C-Chain
    function receiveTeleporterMessage(bytes32 sourceBlockchainID, address originSenderAddress, bytes memory message) external override {
        require(msg.sender == address(teleporterMessenger), "Only Teleporter");

        // Decode message: assume message is abi.encode(playerAddress, score, fee)
        (address player, uint256 score, uint256 fee) = abi.decode(message, (address, uint256, uint256));

        require(fee >= ENTRY_FEE, "Insufficient fee");

        // Update player score
        players[player].score = score;
        players[player].lastUpdate = block.timestamp;

        // Maintain leaderboard (simple bubble sort for MVP)
        _updateLeaderboard(player);

        emit ScoreUpdated(player, score);
        emit EntryReceived(player, fee);
    }

    function _updateLeaderboard(address player) internal {
        // Simple implementation: insert or update in sorted list
        // For MVP, assume small number of players
        uint256 len = leaderboard.length;
        for (uint256 i = 0; i < len; i++) {
            if (leaderboard[i] == player) {
                // Remove and reinsert
                for (uint256 j = i; j < len - 1; j++) {
                    leaderboard[j] = leaderboard[j + 1];
                }
                leaderboard.pop();
                len--;
                break;
            }
        }
        // Insert in order
        uint256 insertPos = len;
        for (uint256 i = 0; i < len; i++) {
            if (players[leaderboard[i]].score < players[player].score) {
                insertPos = i;
                break;
            }
        }
        leaderboard.push();
        for (uint256 i = len; i > insertPos; i--) {
            leaderboard[i] = leaderboard[i - 1];
        }
        leaderboard[insertPos] = player;
    }

    function getTopPlayers(uint256 count) external view returns (address[] memory) {
        uint256 len = leaderboard.length < count ? leaderboard.length : count;
        address[] memory top = new address[](len);
        for (uint256 i = 0; i < len; i++) {
            top[i] = leaderboard[i];
        }
        return top;
    }
}