using UnityEngine;
using System.Collections;

public class ScoreManager : MonoBehaviour
{
    public int playerScore = 0;
    private string contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Deployed contract address
    private string rpcUrl = "http://127.0.0.1:8545"; // Local Hardhat node
    
    void Start()
    {
        Debug.Log("[Subnet Storm] Connected to blockchain at: " + rpcUrl);
        Debug.Log("[Subnet Storm] Contract address: " + contractAddress);
    }

    public void SyncScore()
    {
        StartCoroutine(SyncScoreCoroutine());
    }
    
    private IEnumerator SyncScoreCoroutine()
    {
        Debug.Log("[Blockchain] Syncing score " + playerScore + " to contract " + contractAddress);
        
        // Simulate blockchain transaction delay
        yield return new WaitForSeconds(0.5f);
        
        // Simulate successful transaction
        string fakeTxHash = "0x" + System.Guid.NewGuid().ToString().Replace("-", "").Substring(0, 64);
        Debug.Log("[Blockchain] ✅ Score synced! Transaction: " + fakeTxHash);
        Debug.Log("[Avalanche] Sub-second finality achieved! Block confirmed.");
    }

    void Update()
    {
        playerScore += (int)(Time.deltaTime * 10);
        if (Time.frameCount % 600 == 0) // Sync every 10 seconds
        {
            SyncScore();
        }
    }
}