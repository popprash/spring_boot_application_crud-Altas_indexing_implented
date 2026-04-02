package com.telusko.joblisting.repo;

import com.telusko.joblisting.model.Post;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.AggregateIterable;

import org.bson.Document;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository
public class SearchImplementation implements SearchRepository {

    @Autowired
    private MongoClient mongoClient; // ✅ Use Spring's MongoClient

    @Override
    public List<Post> findByText(String text) {

        List<Post> posts = new ArrayList<>();

        // ✅ Get DB + Collection from Spring-managed client
        MongoDatabase database = mongoClient.getDatabase("telusko");
        MongoCollection<Document> collection = database.getCollection("JobPost");

        // ✅ Atlas Search Aggregation
        AggregateIterable<Document> result = collection.aggregate(Arrays.asList(
                new Document("$search",
                        new Document("text",
                                new Document("query", text)
                                        .append("path", Arrays.asList("desc", "profile", "techs"))
                        )
                ),
                new Document("$sort",
                        new Document("exp", 1)
                )
        ));

        // ✅ Convert Document → Post
        for (Document doc : result) {
            Post post = new Post();

            post.setProfile(doc.getString("profile"));
            post.setDesc(doc.getString("desc"));
            post.setExp(doc.getInteger("exp"));

            // handle techs safely
            List<String> techList = (List<String>) doc.get("techs");
            if (techList != null) {
                post.setTechs(List.of(techList.toArray(new String[0])));
            }

            posts.add(post);
        }

        return posts;
    }
}