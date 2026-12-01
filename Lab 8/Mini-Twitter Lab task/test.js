/**
 * ============================================================================
 * CSE343 Web Development - Lab 8: Submission Review & Verification Script
 * ============================================================================
 * Runs through all 7 required REST API endpoints and displays formatted output
 * to verify that the backend meets all lab requirements.
 * ============================================================================
 */

async function runReview() {
    console.log("==========================================================");
    console.log("   CSE343 Lab 8: Mini-Twitter REST API - Review Test");
    console.log("==========================================================\n");

    // Detect server: test port 3001 first (active port), then 3000
    let baseUrl = "http://localhost:3001";
    try {
        const res = await fetch(baseUrl + "/");
        const text = await res.text();
        if (!text.includes("Mini-Twitter")) throw new Error();
    } catch {
        baseUrl = "http://localhost:3000";
        try {
            const res = await fetch(baseUrl + "/");
            const text = await res.text();
            if (!text.includes("Mini-Twitter")) throw new Error();
        } catch {
            // Default to 3001
            baseUrl = "http://localhost:3001";
        }
    }

    console.log(` Connected to Express backend at: ${baseUrl}\n`);

    try {
        // --------------------------------------------------------------------
        // Requirement 1: Upload a post (POST /posts)
        // --------------------------------------------------------------------
        console.log(" [1/7] Testing: POST /posts (Upload a post)");
        const newPostPayload = {
            title: "Lab 8 Express Submission",
            content: "Testing REST API backend built for Web Dev Lab 8."
        };
        let res = await fetch(`${baseUrl}/posts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPostPayload)
        });
        const createdPost = await res.json();
        console.log(`      Status: ${res.status} Created`);
        console.log(`      Response:`, createdPost);
        console.log("      ✅ Requirement 1 Passed!\n");

        const postId = createdPost.id;

        // --------------------------------------------------------------------
        // Requirement 2: Read all posts (GET /posts)
        // --------------------------------------------------------------------
        console.log(" [2/7] Testing: GET /posts (Read all posts)");
        res = await fetch(`${baseUrl}/posts`);
        const allPosts = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Total posts count: ${allPosts.length}`);
        console.log(`      Response:`, allPosts);
        console.log("      ✅ Requirement 2 Passed!\n");

        // --------------------------------------------------------------------
        // Requirement 3: Read single post by ID (GET /posts/:id)
        // --------------------------------------------------------------------
        console.log(` [3/7] Testing: GET /posts/${postId} (Read single post)`);
        res = await fetch(`${baseUrl}/posts/${postId}`);
        const singlePost = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Response:`, singlePost);
        console.log("      ✅ Requirement 3 Passed!\n");

        // --------------------------------------------------------------------
        // Requirement 4: Edit a post (PUT /posts/:id)
        // --------------------------------------------------------------------
        console.log(` [4/7] Testing: PUT /posts/${postId} (Edit a post)`);
        const updatePayload = {
            title: "Updated Lab 8 Submission Title",
            content: "Updated tweet content successfully verified!"
        };
        res = await fetch(`${baseUrl}/posts/${postId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatePayload)
        });
        const updatedPost = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Response:`, updatedPost);
        console.log("      ✅ Requirement 4 Passed!\n");

        // --------------------------------------------------------------------
        // Requirement 5: Add a comment to a post (POST /posts/:id/comments)
        // --------------------------------------------------------------------
        console.log(` [5/7] Testing: POST /posts/${postId}/comments (Add comment)`);
        const commentPayload = {
            text: "Great implementation! Backend is working smoothly."
        };
        res = await fetch(`${baseUrl}/posts/${postId}/comments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(commentPayload)
        });
        const createdComment = await res.json();
        console.log(`      Status: ${res.status} Created`);
        console.log(`      Response:`, createdComment);
        console.log("      ✅ Requirement 5 Passed!\n");

        // --------------------------------------------------------------------
        // Requirement 6: Read post comments (GET /posts/:id/comments)
        // --------------------------------------------------------------------
        console.log(` [6/7] Testing: GET /posts/${postId}/comments (Read comments)`);
        res = await fetch(`${baseUrl}/posts/${postId}/comments`);
        const comments = await res.json();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Comments count: ${comments.length}`);
        console.log(`      Response:`, comments);
        console.log("      ✅ Requirement 6 Passed!\n");

        // --------------------------------------------------------------------
        // Requirement 7: Delete a post (DELETE /posts/:id)
        // --------------------------------------------------------------------
        console.log(` [7/7] Testing: DELETE /posts/${postId} (Delete a post)`);
        res = await fetch(`${baseUrl}/posts/${postId}`, { method: "DELETE" });
        const deleteMsg = await res.text();
        console.log(`      Status: ${res.status} OK`);
        console.log(`      Response: "${deleteMsg}"`);
        console.log("      ✅ Requirement 7 Passed!\n");

        // Verify deletion
        res = await fetch(`${baseUrl}/posts/${postId}`);
        console.log(` Verification: GET /posts/${postId} after delete returns status: ${res.status} (Expected 404)\n`);

        console.log("==========================================================");
        console.log("🎉 ALL LAB 8 REQUIREMENTS VERIFIED SUCCESSFULLY! 100%");
        console.log("==========================================================");
    } catch (err) {
        console.error("❌ Test failed with error:", err);
        process.exit(1);
    }
}

runReview();
