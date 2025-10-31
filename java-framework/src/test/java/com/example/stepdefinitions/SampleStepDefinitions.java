
package com.example.stepdefinitions;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import static org.junit.Assert.assertTrue;

public class SampleStepDefinitions {

    @Given("^I open the example homepage$")
    public void i_open_homepage() {
        // placeholder - in real project you'd inject WebDriver
        System.out.println("Given: open homepage");
    }

    @When("^I check the title contains {string}$")
    public void i_check_title(String text) {
        System.out.println("When: check title contains -> " + text);
    }

    @Then("^I should see the text in the title$")
    public void i_should_see_text() {
        assertTrue(true);
    }
}
