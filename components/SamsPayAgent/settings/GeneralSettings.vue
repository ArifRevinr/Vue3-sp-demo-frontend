<template>
  <section class="dashboard">
    <main-layout>
      <div class="content-header row">
        <div class="content-header-left col-md-9 col-12 mb-2">
          <div class="row breadcrumbs-top">
            <div class="col-12">
              <h5 class="content-header-title float-left mt-50">Settings</h5>
              <div class="breadcrumb-wrapper">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <router-link to="/">Home</router-link>
                  </li>
                  <!-- <li class="breadcrumb-item active">General Setting</li> -->
                  <li class="breadcrumb-item active">Agent Details</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="content-body">
        <!-- account setting page -->
        <section id="page-account-settings">
          <div class="row">
            <!-- left menu section -->
            <div class="col-md-3 mb-md-0">
              <ul class="nav nav-pills flex-column nav-left">
                <!-- general -->
                <li class="nav-item">
                  <a
                    class="nav-link"
                    id="account-pill-general"
                    :class="{ active: active_tab === 'general' }"
                    @click="onChangeTab('general')"
                  >
                    <i data-feather="home" class="font-medium-3 mr-1"></i>
                    <span class="font-weight-bold">Primary Information </span>
                  </a>
                </li>

                <!-- general -->
                <li class="nav-item">
                  <a
                    class="nav-link"
                    id="agent-pill-address"
                    :class="{ active: active_tab === 'headquarter' }"
                    @click="onChangeTab('headquarter')"
                  >
                    <i data-feather="map-pin" class="font-medium-3 mr-1"></i>
                    <span class="font-weight-bold">Headquarter</span>
                  </a>
                </li>
                <!-- information -->
                <li class="nav-item">
                  <a
                    class="nav-link"
                    id="account-pill-info"
                    :class="{ active: active_tab === 'contact_person' }"
                    @click="onChangeTab('contact_person')"
                  >
                    <i data-feather="user" class="font-medium-3 mr-1"></i>
                    <span class="font-weight-bold">Key Contact Person</span>
                  </a>
                </li>
                <li class="nav-item d-none">
                  <a
                    class="nav-link"
                    id="account-pill-info"
                    :class="{ active: active_tab === 'branch' }"
                    @click="onChangeTab('branch')"
                  >
                    <i data-feather="users" class="font-medium-3 mr-1"></i>
                    <span class="font-weight-bold">Branch</span>
                  </a>
                </li>
                <!-- <li class="nav-item">
                  <a
                    class="nav-link"
                    id="account-pill-info"
                    :class="{ active: active_tab === 'email_contacts' }"
                    @click="onChangeTab('email_contacts')"
                  >
                    <i data-feather="users" class="font-medium-3 mr-1"></i>
                    <span class="font-weight-bold">Contacts</span>
                  </a>
                </li> -->
                <!-- social -->
                <!-- <li class="nav-item">
                                <a class="nav-link" id="account-pill-info" :class="{ active: active_tab === 'social' }" @click="onChangeTab('social')">
                                    <i data-feather="link" class="font-medium-3 mr-1"></i>
                                    <span class="font-weight-bold">Web & Social</span>
                                </a>
                            </li> -->
              </ul>
            </div>
            <!--/ left menu section -->

            <!-- right content section -->
            <div class="col-md-9">
              <div class="card">
                <div class="tab-content" style="padding: 15px">
                  <!-- general tab -->
                  <div
                    class="tab-pane"
                    :class="{ active: active_tab === 'general' }"
                    id="account-vertical-general"
                  >
                    <div class="form-row">
                      <div class="col-md-3">
                        <vue-upload-avatar
                          class="company-logo-uploader"
                          :init_img="info.company.logo_url"
                          v-on:confirmedUpload="upload_company_logo"
                        ></vue-upload-avatar>
                        <div class="media-body mt-50">
                          <p>
                            Allowed JPG, GIF or PNG. Max size of 800kB
                          </p>
                        </div>
                      </div>
                      <div class="col-md-9">
                        <div class="form-row">
                          <div class="col-12 form-group">
                            <label for="account-username">
                              <b>Business Name</b>
                            </label>
                            <input
                              readonly
                              type="text"
                              class="form-control"
                              id="account-username"
                              v-model="form.general.company_name"
                              placeholder="Agent Name"
                              value=""
                            />
                          </div>
                          <div class="col-12 form-group">
                            <label for="account-username">
                              <b>Agent Code</b>
                            </label>
                            <input
                              readonly
                              type="text"
                              class="form-control"
                              id="account-username"
                              v-model="form.general.agent_code"
                              placeholder="Agent Name"
                              value=""
                            />
                          </div>
                          <div class="col-6">
                            <div class="form-group">
                              <label for="account-name">
                                <b>Commission Contact Email</b>
                              </label>
                              <input
                                readonly
                                type="email"
                                class="form-control"
                                id="account-name"
                                v-model="form.general.admin_email"
                                placeholder="Admin E-mail"
                                value=""
                              />

                            </div>
                          </div>
                          <div class="col-12 col-sm-6">
                            <div class="form-group">
                              <label for="primary_phone"
                                ><b>Commission Contact Phone Number</b>
                                <span class="text-danger">*</span></label
                              >
                              <div class="input-group">
                                <select
                                  v-model="form.general.agent_mobile_country_id"
                                  class="browser-default custom-select"
                                >
                                  <option selected>Calling code</option>
                                  <option
                                    v-for="(item, index) in countryList"
                                    :key="index"
                                    :value="item.id"
                                  >
                                    {{
                                      item.name + "(+" + item.calling_code + ")"
                                    }}
                                  </option>
                                </select>
                                <div class="input-group-append">
                                  <input
                                    type="text"
                                    v-model="form.general.primary_phone"
                                    class="form-control"
                                    placeholder="Primary Phone"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="col-12">
                            <button
                              type="button"
                              v-on:click="update_agent_general_data()"
                              class="btn btn-primary cust_btn"
                            >
                              Next
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <!--/ general tab -->

                  <!-- agent-address tab -->
                  <div
                    class="tab-pane wait_me_loader"
                    :class="{ active: active_tab === 'headquarter' }"
                  >
                    <!-- header media -->
                    <div class="row">
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="address_one"
                            ><b>Address line 1</b>
                            <span class="text-danger">*</span></label
                          >
                          <input
                            type="text"
                            v-model="form.headquarter.address_one"
                            class="form-control"
                            id="address_one"
                            placeholder="Address line 1"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="address_two"><b>Address line 2</b> </label>
                          <input
                            type="text"
                            v-model="form.headquarter.address_two"
                            class="form-control"
                            id="address_two"
                            placeholder="Address line 2"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="state"
                            ><b>State</b> <span class="text-danger"></span
                          ></label>
                          <input
                            type="text"
                            v-model="form.headquarter.state"
                            class="form-control"
                            id="state"
                            placeholder="State"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="city">
                            <b>City</b> <span class="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            v-model="form.headquarter.city"
                            class="form-control"
                            id="city"
                            placeholder="City"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="zipcode"><b>Post Code</b></label>
                          <input
                            type="text"
                            v-model="form.headquarter.zipcode"
                            class="form-control"
                            id="zipcode"
                            placeholder="Post Code"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <label class="form-label" for="country_id"
                          ><b>Country of Domicile</b></label
                        >
                        <treeselect
                          disabled
                          v-model="form.headquarter.country_id"
                          :options="countrySelectList"
                          placeholder="Select Country"
                          id="country_id"
                          autocomplete="off"
                        />
                      </div>
                      <div class="col-12">
                        <button
                          type="button"
                          v-on:click="agent_headquarter_data()"
                          class="btn btn-primary mt-2 mr-1 cust_btn"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  </div>
                  <!--/ general tab -->

                  <!-- information -->
                  <div
                    class="tab-pane wait_me_loader"
                    :class="{ active: active_tab === 'contact_person' }"
                  >
                    <div class="row">
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-birth-date">
                            <b>Key Contact Person's Name</b>
                            <span class="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            v-model="form.general.contact_person"
                            class="form-control"
                            placeholder="Contact Person Name"
                            id="account-birth-date"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-website">
                            <b>Key Contact Person's Designation</b>
                          </label>
                          <input
                            type="text"
                            v-model="form.general.contact_person_designation"
                            class="form-control"
                            id="account-website"
                            placeholder="Designation"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="primary_phone"
                            ><b>Key Contact Person's Phone</b> <span class="text-danger">*</span></label
                          >
                          <div class="input-group">
                            <select
                              v-model="form.general.contact_number_country_id"
                              class="browser-default custom-select col-4"
                            >
                              <option selected>Calling code</option>
                              <option
                                v-for="(item, index) in countryList"
                                :key="index"
                                :value="item.id"
                              >
                                {{ item.name + "(+" + item.calling_code + ")" }}
                              </option>
                            </select>
                            <div class="input-group-append">
                              <input
                                type="text"
                                v-model="form.general.contact_number"
                                class="form-control"
                                placeholder="Phone"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-phone"
                            ><b>Key Contact Person's Email</b> <span class="text-danger">*</span></label
                          >
                          <input
                            type="text"
                            v-model="form.general.contact_email"
                            class="form-control"
                            id="account-phone"
                            placeholder="E-mail"
                          />
                        </div>
                      </div>
                      <div class="col-12">
                        <button
                          type="button"
                          v-on:click="update_agent_contact_person_data()"
                          class="btn btn-primary mt-1 mr-1 cust_btn"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                  <!--/ information -->
                  <!-- branch -->
                  <div
                    class="tab-pane wait_me_loader"
                    :class="{ active: active_tab === 'branch' }"
                  >
                    <div class="row" v-if="branch_list">
                      <div class="col">
                        <!-- <button type="button" class="btn btn-primary mb-1 float-right cust_btn" v-on:click="add_branch()"> Add New </button> -->
                        <div class="table-responsive">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th width="2%">Sl</th>
                                        <th>Agent Code</th>
                                        <th>Branch Name</th>
                                        <th>Primary Email</th>
                                        <th>Country</th>
                                        <th>Key Contact</th>
                                        <th>Login email</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody  v-if="data_branch_list && data_branch_list.length > 0">
                                    <tr v-for="(row, index) in data_branch_list" :key="index">
                                        <td v-html="index+1"></td>
                                        <td v-html="row.branch_banner_code"> </td>
                                        <td v-html="row.branch_name"> </td>
                                        <td v-html="row.branch_email"> </td>
                                        <td v-html="row.capital"> </td>
                                        <td v-html="row.key_contact_person"> </td>
                                        <td v-html="row.email"> </td>
                                        <td class="text-center"> 
                                          <i style="cursor: pointer;" class="fa fa-pencil-square-o" aria-hidden="true" v-on:click="edit_branch(row)"></i>
                                        </td>
                                    </tr>

                                </tbody>
                                <tbody  v-else >
                                    <tr>
                                        <th colspan="8" class="text-center">
                                          <span v-if="data_branch_list === null" >Processing...</span>
                                          <span v-else >
                                                <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                                                Found no branch.
                                            </span>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                      </div>
                    </div>

                  
                    <div class="form-row" v-if="branch_add">
                      <div class="col-12 col-sm-2">
                        <div class="form-group">
                          <label for="account-birth-date">
                            <b>Branch Agent Code</b>
                            <span class="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            v-model="form.branch.branch_banner_code"
                            class="form-control"
                            placeholder="Branch Agent Code"
                            id="account-birth-date"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-4">
                        <div class="form-group">
                          <label for="account-website"
                            ><b>Branch Name</b>
                            <span class="text-danger">*</span></label
                          >
                          <input
                            type="text"
                            v-model="form.branch.branch_name"
                            class="form-control"
                            placeholder="Branch Name"
                          />
                        </div>
                      </div>

                      <div class="col-12 col-sm-6">
                        <label class="form-label" for="country_id"
                          ><b>Country of Domicile</b> <span class="text-danger">*</span></label
                        >
                        <treeselect
                          v-model="form.branch.country_id"
                          :options="countrySelectList"
                          placeholder="Select Country"
                          id="country_id"
                          autocomplete="off"
                        />
                      </div>


                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="primary_phone"
                            ><b>Primary Email</b> <span class="text-danger">*</span></label
                          >
                          <input
                            type="text"
                            v-model="form.branch.branch_email"
                            class="form-control"
                            placeholder="Primary Email"
                          />
                        </div>
                      </div>
                    
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-phone"
                            ><b>Key Contact Person</b> <span class="text-danger">*</span></label
                          >
                          <input
                            type="text"
                            v-model="form.branch.key_contact_person"
                            class="form-control"
                            id="account-phone"
                            placeholder="Key Contact Person"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-phone"
                            ><b>Login Email</b> <!--<span class="text-danger">*</span>--></label
                          >
                          <input
                            type="text"
                            v-model="form.branch.login_email"
                            class="form-control"
                            id="account-phone"
                            placeholder="Login Email"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-phone">
                            <b>Login Password</b>
                            <!--<span class="text-danger" v-if="!form.branch.id">*</span>-->
                          </label>
                          <input
                            type="password"
                            v-model="form.branch.login_password"
                            class="form-control"
                            id="account-phone"
                            placeholder="Login Password"
                          />
                        </div>
                      </div>
                      <div class="col-12">

                        <button type="button"
                          v-on:click="save_branch()"
                          class="btn btn-primary mt-1 mr-1 cust_btn" v-if="!form.branch.id">
                          Save
                        </button>

                        <button type="button"
                          v-on:click="save_branch()"
                          class="btn btn-primary mt-1 mr-1 cust_btn" v-if="form.branch.id">
                          Update
                        </button>

                        <button
                          type="button"
                          v-on:click="show_branch_list()"
                          class="btn btn-outline-info mt-1 mr-1 back_btn"
                        >
                          Back
                        </button>
                      </div>
                    </div>
                  </div>
                  <!--/ branch -->
                  <!-- email_contacts -->
                  <div
                    class="tab-pane wait_me_loader"
                    :class="{ active: active_tab === 'email_contacts' }"
                  >
                    <div class="row" v-if="email_contact_list">
                      <div class="col">
                        <button type="button" class="btn btn-primary mb-1 float-right" v-on:click="add_email_contact()"> Add New </button>
                        <div class="table-responsive">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th width="2%">Sl</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Default</th>
                                        <th>Active</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody  v-if="data_email_contact_list && data_email_contact_list.length > 0">
                                    <tr v-for="(row, index) in data_email_contact_list" :key="index">
                                        <td v-html="index+1"></td>
                                        <td v-html="row.email"> </td>
                                        <td v-html="row.phone"> </td>
                                        <td> 
                                          <span v-if="row.is_primary == 1" class="badge badge-pill badge-light-success">
                                            Yes
                                          </span>
                                          <span v-if="row.is_primary == 0" class="badge badge-pill badge-light-danger">
                                            No
                                          </span>
                                        </td>
                                        <td>
                                          <span v-if="row.active == 1" class="badge badge-pill badge-light-success">
                                            Active
                                          </span>
                                          <span v-if="row.active == 0" class="badge badge-pill badge-light-danger">
                                            Inactive
                                          </span>
                                        </td>
                                        <td class="text-center">
                                            <i style="cursor: pointer;" class="fa fa-pencil-square-o" aria-hidden="true" v-on:click="edit_email_contact(row)"></i>
                                        </td>
                                    </tr>

                                </tbody>
                                <tbody  v-else >
                                    <tr>
                                        <th colspan="5" class="text-center">
                                          <span v-if="data_email_contact_list === null" >Processing...</span>
                                          <span v-else >
                                                <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                                                Found no Contacts.
                                            </span>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                      </div>
                    </div>

                  
                    <div class="row" v-if="email_contact_add">
                      
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-birth-date"><b>Email</b> <span class="text-danger">*</span></label>
                          <input
                            type="text"
                            v-model="form.email_contact.email"
                            class="form-control"
                            placeholder="Email"
                            id="account-birth-date"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-birth-date"><b>Phone</b> <span class="text-danger">*</span></label>
                          <input
                            type="text"
                            v-model="form.email_contact.phone"
                            class="form-control"
                            placeholder="Phone"
                            id="account-birth-date"
                          />
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-birth-date"><b>Default</b> <span class="text-danger">*</span></label>
                            <select v-model="form.email_contact.is_primary" class="browser-default custom-select">
                              <option selected>Default</option>
                              <option :value="1">Yes</option>
                              <option :value="0">No</option>
                            </select>
                        </div>
                      </div>
                      <div class="col-12 col-sm-6">
                        <div class="form-group">
                          <label for="account-birth-date"><b>Active</b> <span class="text-danger">*</span></label>
                            <select v-model="form.email_contact.active" class="browser-default custom-select">
                              <option selected>Status</option>
                              <option :value="0">Inactive</option>
                              <option :value="1">Active</option>
                            </select>
                        </div>
                      </div>

                      <div class="col-12">

                        <button type="button"
                          v-on:click="save_email_contact()"
                          class="btn btn-primary mt-1 mr-1" v-if="!form.email_contact.id">
                          Save
                        </button>

                        <button type="button"
                          v-on:click="save_email_contact()"
                          class="btn btn-primary mt-1 mr-1" v-if="form.email_contact.id">
                          Update
                        </button>

                        <button
                          type="button"
                          v-on:click="show_email_contact_list()"
                          class="btn btn-info mt-1 mr-1"
                        >
                          Back
                        </button>
                      </div>
                    </div>
                  </div>
                  <!--/ email_contacts -->

                  <!-- social -->
                  <!-- <div class="tab-pane wait_me_loader"  :class="{ active: active_tab === 'social' }">
                                    <div class="row">
                                        <div class="col-12 mb-1">
                                            <h4>
                                                <link-icon size="1.5x" class="custom-class"></link-icon>
                                                <span class="ml-75">Social Links</span>
                                            </h4>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-group">
                                                <label for="website">Website</label>
                                                <input type="url" v-model="form.contact_person.website"  class="form-control" placeholder="Website" id="website" />
                                            </div>
                                        </div>
                                        <div class="col-12 col-sm-6">
                                            <div class="form-group">
                                                <label for="twitter">Twitter</label>
                                                <input type="url" v-model="form.contact_person.twitter" class="form-control" id="twitter" placeholder="Twitter" />
                                            </div>
                                        </div>                                                    
                                        <div class="col-12 col-sm-6">
                                            <div class="form-group">
                                                <label for="facebook">Facebook</label>
                                                <input type="url" v-model="form.contact_person.facebook" class="form-control" id="facebook" placeholder="Facebook" />
                                            </div>
                                        </div>
                                        <div class="col-12 col-sm-6">
                                            <div class="form-group">
                                                <label for="linkedin">LinkedIn</label>
                                                <input type="url" v-model="form.contact_person.linkedin" class="form-control" id="linkedin" placeholder="LinkedIn" />
                                            </div>
                                        </div>
                                        <div class="col-12 col-sm-6">
                                            <div class="form-group">
                                                <label for="instagram">Instagram</label>
                                                <input type="url" v-model="form.contact_person.instagram" class="form-control" id="instagram" placeholder="Instagram" />
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <button type="button" v-on:click="agent_web_and_social_data()" class="btn btn-primary mt-1 mr-1">Submit</button>
                                        </div>
                                    </div>
                                </div> -->
                  <!--/ social -->
                </div>
              </div>
            </div>
            <!--/ right content section -->
          </div>
        </section>
        <!-- / account setting page -->
      </div>
    </main-layout>
  </section>
</template>

<script>
import MainLayout from "../MainLayout.vue";
import VueUploadAvatar from "../../VueUploadAvatar.vue";
import Treeselect from "@riophae/vue-treeselect";
import feather from "feather-icons";
// import { LinkIcon } from 'vue-feather-icons'

export default {
  name: "GeneralSettings",
    metaInfo: {
        titleTemplate:' %s | General Setting'
    },
  components: {
    MainLayout,
    VueUploadAvatar,
    Treeselect,
    // LinkIcon
  },
  data: () => {
    return {
      form: {
        general: {
          id: "",
          company_name: "",
          admin_email: "",
          primary_phone: "",
          agent_mobile_country_id: null,
          contact_person: "",
          contact_person_designation: "",
          contact_number_country_id: null,
          contact_number: "",
          contact_email: "",
        },
        headquarter: {
          id: "",
          address_one: "",
          address_two: "",
          state: "",
          city: "",
          zipcode: "",
          country_id: null,
          agent_company_id: null,
        },
        contact_person: {
          id: "",
          contact_person: "",
          contact_person_designation: "",
          contact_number_country_id: null,
          contact_number: "",
          contact_email: "",
          website: "",
          twitter: "",
          facebook: "",
          linkedin: "",
          instagram: "",
          agent_company_id: null,
        },
        branch: {
          id: "",
          branch_name: "",
          branch_banner_code: "",
          branch_email: "",
          key_contact_person: "",
          login_email: "",
          login_password: "",
          country_id: null,
        },
        email_contact: {
          id: "",
          email: "",
          phone: "",
          is_primary: null,
          active: null,
        },
      },
      info: {
        company: {
          logo_url: null,
        },
      },
      countryList: [],
      countrySelectList: [],
      active_tab: "general",
      branch_list: true,
      branch_add: false,
      data_branch_list: [],
      email_contact_list: true,
      email_contact_add: false,
      data_email_contact_list: [],
    };
  },
  methods: {
    upload_company_logo: function (form_data) {
      var ref = this;
      ref.ajax_setup("agent_api_token");
      var jq = ref.jq();
      var url = ref.url("api/v1/agent/ajax/upload_agent_company_logo");

      ref.wait_me(".company-logo-uploader");

      jq.ajax({
        url: url,
        data: form_data,
        processData: false,
        contentType: false,
        type: "POST",
        success: (res) => {
          ref.info.company.logo_url = res.data.logo_url;
          ref.$store.commit('siteInfo', {
              key: 'agent_company_logo_url',
              val: res.data.logo_url
          });
          ref.$store.commit("siteInfo", {
            key: "company",
            val: ref.info.company,
          });

          ref.alert(res.msg);
        },
      })
        .fail((err) => ref.alert(ref.err_msg(err), "error"))
        .always(() => ref.wait_me(".company-logo-uploader", "hide"));
    },
    update_agent_general_data: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me("#account-vertical-general");
        var res = await jq.post(
          ref.url("api/v1/agent/ajax/update_agency_general_data"),
          ref.form.general
        );
        ref.alert(res.msg);
        this.get_agent_data();
        ref.onChangeTab("headquarter");
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me("#account-vertical-general", "hide");
      }
    },
    agent_headquarter_data: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.post(
          ref.url("api/v1/agent/ajax/update_agency_headquarter_data"),
          ref.form.headquarter
        );
        ref.alert(res.msg);
        this.get_agent_data();
        ref.onChangeTab("contact_person");
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    update_agent_contact_person_data: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.post(
          ref.url("api/v1/agent/ajax/update_agency_contact_data_uclan_agent"),
          ref.form.general
        );
        ref.alert(res.msg);
        // this.get_agent_data();
        // ref.onChangeTab('social');
        ref.$router.push("/dashboard");
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    agent_web_and_social_data: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        // ref.wait_me('#wait_me_loader');
        var res = await jq.post(
          ref.url("api/v1/agent/ajax/update_agency_web_and_social_data"),
          ref.form.contact_person
        );
        ref.alert(res.msg);
        ref.$router.push("/dashboard");
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        // ref.wait_me('#wait_me', 'hide');
      }
    },
    onChangeTab: function (value) {
      var ref = this;
      ref.active_tab = value;
    },
    reset_general_form: function () {
      var ref = this;
      ref.form.general.company_name = "";
      ref.form.general.admin_email = "";
      ref.form.general.primary_phone = "";
    },
    /* set_general_form_data: function(){
            var ref=this;
            ref.form.general.id = this.cn(this.$store.state, 'site.auth_user.agent.id', null);
            ref.form.general.company_name = this.cn(this.$store.state, 'site.auth_user.agent.name', null);
            ref.form.general.admin_email = this.cn(this.$store.state, 'site.auth_user.agent.email', null);
            ref.form.general.primary_phone = this.cn(this.$store.state, 'site.auth_user.agent.agent_mobile', null);
            ref.form.headquarter.agent_company_id = this.cn(this.$store.state, 'site.auth_user.agent.id', null);
            ref.form.contact_person.agent_company_id = this.cn(this.$store.state, 'site.auth_user.agent.id', null);
        }, */
    get_agent_data: async function () {
      var ref = this;
      var jq = ref.jq();
      var url = ref.url("api/v1/agent/ajax/get_agency_detials");

      try {
        // ref.wait_me('#wait_me_loader');

        var res = await jq.get(url);
        ref.form.general.id = res.data.agentCompany.id;
        ref.form.general.company_name = res.data.agentCompany.name;
        ref.form.general.agent_code = res.data.agentCompany.agent_code;
        ref.form.general.admin_email = res.data.agentCompany.email;
        ref.form.general.agent_mobile_country_id =
          res.data.agentCompany.agent_mobile_country_id;
        ref.form.general.primary_phone = res.data.agentCompany.agent_mobile;

        ref.info.company.logo_url = res.data.logo_url;

        if (res.data.agentCompany.office) {
          ref.form.headquarter = res.data.agentCompany.office;
        }
        ref.form.headquarter.country_id = res.data.agentCompany.country_id;

        ref.form.general.contact_person = res.data.agentCompany.contact_person;
        ref.form.general.contact_person_designation =
          res.data.agentCompany.contact_person_designation;
        ref.form.general.contact_number_country_id =
          res.data.agentCompany.contact_number_country_id;
        ref.form.general.contact_number = res.data.agentCompany.contact_number;
        ref.form.general.contact_email = res.data.agentCompany.contact_email;

        // if(res.data.agentCompany.profile){
        //     ref.form.contact_person = res.data.agentCompany.profile
        // }
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    get_country_data: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.get(ref.url("api/v1/agent/ajax/get_country_list"));
        ref.countryList = res.data.country;
        ref.countrySelectList = res.data.country.map((item) => {
          return {
            id: item.id,
            label: item.name,
          };
        });
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    get_branch_list: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.get(ref.url("api/v1/agent/ajax/get_branch_list"));
        ref.data_branch_list = res.data.agent_branches;
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    add_branch: async function () {
      var ref = this;
      ref.branch_list= false;
      ref.branch_add= true;
    },
    show_branch_list: async function () {
      var ref = this;
      ref.branch_list= true;
      ref.branch_add= false;
      ref.get_branch_list();
      ref.reset_branch_form();
    },
    save_branch: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.post(
          ref.url("api/v1/agent/ajax/save_branch_info"),
          ref.form.branch
        );
        ref.alert(res.msg);
        ref.branch_list= true;
        ref.branch_add= false;
        ref.reset_branch_form();
        ref.get_branch_list();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    edit_branch: async function (row) {
      var ref = this;
      ref.branch_list= false;
      ref.branch_add= true;

      ref.form.branch.id = row.id;
      ref.form.branch.branch_name = row.branch_name;
      ref.form.branch.branch_banner_code = row.branch_banner_code;
      ref.form.branch.branch_email = row.branch_email;
      ref.form.branch.key_contact_person = row.key_contact_person;
      ref.form.branch.login_email = row.email;
      ref.form.branch.country_id = row.country_id;

    },
    reset_branch_form: function () {
      var ref = this;
      ref.form.branch.id = "";
      ref.form.branch.branch_name = "";
      ref.form.branch.branch_banner_code = "";
      ref.form.branch.branch_email = "";
      ref.form.branch.key_contact_person = "";
      ref.form.branch.login_email = "";
      ref.form.branch.login_password = "";
      ref.form.branch.country_id = null;
    },
    get_email_contact_list: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.get(ref.url("api/v1/agent/ajax/get_email_contact_list"));
        ref.data_email_contact_list = res.data.list;
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    add_email_contact: async function () {
      var ref = this;
      ref.email_contact_list= false;
      ref.email_contact_add= true;
    },
    save_email_contact: async function () {
      var ref = this;
      var jq = ref.jq();
      try {
        ref.wait_me(".wait_me_loader");
        var res = await jq.post(
          ref.url("api/v1/agent/ajax/save_email_contact_info"),
          ref.form.email_contact
        );
        ref.alert(res.msg);
        ref.email_contact_list= true;
        ref.email_contact_add= false;
        ref.reset_email_contact_form();
        ref.get_email_contact_list();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me(".wait_me_loader", "hide");
      }
    },
    reset_email_contact_form: function () {
      var ref = this;
      ref.form.email_contact.id = "";
      ref.form.email_contact.email = "";
      ref.form.email_contact.is_primary = "";
      ref.form.email_contact.active = "";
    },
    edit_email_contact: async function (row) {
      var ref = this;
      ref.email_contact_list= false;
      ref.email_contact_add= true;

      ref.form.email_contact.id = row.id;
      ref.form.email_contact.email = row.email;
      ref.form.email_contact.phone = row.phone;
      ref.form.email_contact.is_primary = row.is_primary;
      ref.form.email_contact.active = row.active;

    },
    show_email_contact_list: async function () {
      var ref = this;
      ref.email_contact_list= true;
      ref.email_contact_add= false;
      ref.get_email_contact_list();
      ref.reset_email_contact_form();
    },
  },
  computed: {
    store_auth_user: function () {
      return this.cn(this.$store.state, "site.auth_user", null);
    },
    store_countries: function () {
      return this.$store.state.site.countries;
    },
    treeselect_countries: function () {
      return this.store_countries.map((each) => {
        return {
          id: each.id,
          label: each.name,
        };
      });
    },
    treeselect_countries_calling_code: function () {
      return this.store_countries.map((each) => {
        return {
          id: each.id,
          label: each.name,
        };
      });
    },
  },
  mounted: function () {
    feather.replace();
    // var jq=this.jq();
    // jq('body').addClass('blank-page');
    //this.set_general_form_data();
  },
  created() {
    this.setup_urls();
    //this.set_general_form_data();
    this.get_country_data();
    this.get_agent_data();
    this.get_branch_list();
    this.get_email_contact_list();
  },
};
</script>

<style>
.county_calling_code_select {
  border: none !important;
  width: 120px;
}

#page-account-settings .nav-pills .nav-link.active {
    border-color: rgb(105 102 175) !important;
    background: #6966af !important;
    box-shadow: 0 4px 18px -4px rgba(115, 103, 240, 0.65);
}
#page-account-settings .cust_btn.btn-primary {
    border-color: rgb(105 102 175) !important;
    background: #6966af !important;
    border-radius: 0.357rem !important;
}

#page-account-settings .back_btn{
  border-radius: 0.357rem !important;
}
</style>
