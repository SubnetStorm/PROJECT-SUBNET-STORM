using UnityEngine;

public class PlayerController : MonoBehaviour
{
    public float speed = 5f;
    private Rigidbody2D rb;
    private ScoreManager scoreManager;

    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
        scoreManager = FindObjectOfType<ScoreManager>();
        Debug.Log("[Subnet Storm] Player ready! WASD to move, survive the bullet hell!");
    }

    void Update()
    {
        float moveX = Input.GetAxis("Horizontal");
        float moveY = Input.GetAxis("Vertical");

        Vector2 movement = new Vector2(moveX, moveY);
        rb.velocity = movement * speed;
        
        // Add score for movement (survival)
        if (movement.magnitude > 0 && scoreManager != null)
        {
            scoreManager.playerScore += (int)(movement.magnitude * Time.deltaTime * 10);
        }
    }
    
    void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Bullet"))
        {
            Debug.Log("[Game] Player hit! Score: " + (scoreManager ? scoreManager.playerScore : 0));
        }
    }
}