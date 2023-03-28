package com.movie_catalogue;

import org.junit.Assert;
import org.junit.Test;


public class EnvironmentGetterTest {
    private EnvironmentGetter env = new EnvironmentGetter();

    /**
     * Check if AtlasURI can be gotten from .env file.
     */
    @Test
    public void CheckAtlasURI() {
        Assert.assertNotNull(env.getAtlasUri());
    }
}
