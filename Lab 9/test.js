/**
 * ============================================================================
 * CSE343 Web Development - Lab 9: Mini-Twitter (MongoDB) Verification Script
 * ============================================================================
 * Runs through all 7 REST API endpoints from Lab 8, now backed by MongoDB.
 * ============================================================================
 */

async function runReview() {
    console.log("==========================================================");
    console.log("   CSE343 Lab 9: Mini-Twitter (MongoDB) - Review Test");
    console.log("==========================================================\n");

    let baseUrl = "http://localhost:3000";
    try {
        const res = await fetch(baseUrl + "/");
        const text = await res.text();
        if (!text.includes("Mini-Twitter")) throw new Error();
    } catch {
        baseUrl = "http://localhost:3001";
        try {
            const res = await fetch(baseUrl + "/");
            const text = await res.text();
            if (!text.includes("Mini-Twitter")) throw new Error();
        } catch {
            baseUrl = "http://localhost:3000";
        }
    }

    console.log(`Connected to Express backend at: ${baseUrl}\n`);

    try {
        // 1. Upload a post (POST /posts)
        console.log("[1/7] Testing: POST /posts (Upload a post)");
        const newPostPayload = {
            title: "Lab 9 MongoDB Post",
            content: "Testing Lab 8 Mini-Twitter backend connected to MongoDB."
        };
        let res = await fetch(`${baseUrl}/posts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPostPayload)
        });
        if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
        const createdPost = await res.json();
        console.log(`      Status: ${res.status} Created`);
        console.log(`      Response:`, createdPost);
        console.log("      Passed!\n");

        const postId = createdPost._id;

        // 2. Read all posts (GET /posts)
        console.log("[2/7] Testing: GET /posts (Read all posts)");
        res = await fetch(`${baseUrl}/posts`);
        if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
        const allPosts = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Total posts count: ${allPosts.length}`);
        console.log("      Passed!\n");

        // 3. Read single post by ID (GET /posts/:id)
        console.log(`[3/7] Testing: GET /posts/${postId} (Read single post)`);
        res = await fetch(`${baseUrl}/posts/${postId}`);
        if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
        const singlePost = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Response:`, singlePost);
        console.log("      Passed!\n");

        // 4. Edit a post (PUT /posts/:id)
        console.log(`[4/7] Testing: PUT /posts/${postId} (Edit a post)`);
        const updatePayload = {
            title: "Updated Lab 9 MongoDB Title",
            content: "Updated tweet content stored in MongoDB!"
        };
        res = await fetch(`${baseUrl}/posts/${postId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatePayload)
        });
        if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
        const updatedPost = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Response:`, updatedPost);
        console.log("      Passed!\n");

        // 5. Add a comment to a post (POST /posts/:id/comments)
        console.log(`[5/7] Testing: POST /posts/${postId}/comments (Add comment)`);
        const commentPayload = {
            text: "Great implementation with MongoDB!"
        };
        res = await fetch(`${baseUrl}/posts/${postId}/comments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(commentPayload)
        });
        if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
        const createdComment = await res.json();
        console.log(`      Status: ${res.status} Created`);
        console.log(`      Response:`, createdComment);
        console.log("      Passed!\n");

        // 6. Read post comments (GET /posts/:id/comments)
        console.log(`[6/7] Testing: GET /posts/${postId}/comments (Read comments)`);
        res = await fetch(`${baseUrl}/posts/${postId}/comments`);
        if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
        const comments = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Comments count: ${comments.length}`);
        console.log(`      Response:`, comments);
        console.log("      Passed!\n");

        // 7. Delete a post (DELETE /posts/:id)
        console.log(`[7/7] Testing: DELETE /posts/${postId} (Delete a post)`);
        res = await fetch(`${baseUrl}/posts/${postId}`, { method: "DELETE" });
        if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
        const deleteMsg = await res.text();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Response: "${deleteMsg}"`);
        console.log("      Passed!\n");

        // Verify deletion
        res = await fetch(`${baseUrl}/posts/${postId}`);
        console.log(`Verification: GET /posts/${postId} after delete returns status: ${res.status} (Expected 404)\n`);
        if (res.status !== 404) throw new Error(`Expected 404 after delete, got ${res.status}`);

        console.log("==========================================================");
        console.log("ALL LAB 9 MONGODB ENDPOINTS VERIFIED SUCCESSFULLY!");
        console.log("==========================================================");
    } catch (err) {
        console.error("Test failed with error:", err);
        process.exit(1);
    }
}

runReview();
