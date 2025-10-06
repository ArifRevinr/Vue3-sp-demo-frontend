<template>
    <section class="user_guideline">
        <main-layout>
            <div class="content-header row">
                <div class="content-header-left col-md-12 col-12 mb-2">
                    <div class="row breadcrumbs-top">
                        <div class="col-11">
                            <!-- <h2 class="content-header-title float-left mb-0">Submit List</h2> -->
                            <h5 class="content-header-title float-left mb-0" style="margin-top: 5px">User Guideline</h5>
                            <div class="breadcrumb-wrapper">
                                <ol class="breadcrumb">
                                    <li class="breadcrumb-item"><router-link to="/">Dashboard</router-link></li>
                                    <li class="breadcrumb-item active">User Guideline</li>
                                </ol>
                            </div>
                        </div>
                        <div class="col-1 text-right">
                            <a type="button" download :href="url('static/user-manual.pdf')"
                                class="btn download_btn manual_download_btn mr-0"
                                v-tooltip="'Download User Manual as PDF'" target="_blank">
                                <i class="fa fa-cloud-download"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-12 col-sm-12 col-md-12 col-lg-12">
                    <div class="guide_box">
                        <div class="box_top">
                            <div class="row">
                                <div class="col-12 col-sm-7 col-md-7 col-lg-7">
                                    <h1>User Guideline</h1>
                                    <!-- <p class="mb-3">Welcome to your go-to guide for better understanding our portal---everything you need to navigate, explore and make the most out of your experience is right here!</p>
	                			<div class="search_box">
	                				<div class="left">
	                					<input type="text" class="form-control" placeholder="Search here">
	                					<i class="fa fa-search"></i>
	                				</div>
	                				<div class="right">
	                					<i class="fa fa-info-circle" v-tooltip="'Please search here to quickly find a specific area'"></i>
	                				</div>
	                			</div> -->
                                </div>
                                <div class="col-12 col-sm-5 col-md-5 col-lg-5">
                                    <div class="img_box">
                                        <img :src="url('static/agent/user_guide_book_icon_shadow.png')"
                                            class="guide_book_shad">
                                        <img :src="url('static/agent/user_guide_book_icon.png')" class="guide_book">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="content_box">

                            <div class="row">
                                <div class="col-md-12">
                                    <div class="row guideline_total">
                                        <div class="col-md-4 left_part">
                                            <div class="tabs-section-nav scroll_bar">
                                                <ul role="tablist">
                                                    <li class="nav-item" @click="setActive(0)">
                                                        <a class="nav-link" :class="active_menu == 0 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Introduction
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(1)">
                                                        <a class="nav-link" :class="active_menu == 1 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Register
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(2)">
                                                        <a class="nav-link" :class="active_menu == 2 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Login
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(3)">
                                                        <a class="nav-link"
                                                            :class="active_menu == 3 ? 'active' : '' || active_menu == 3.1 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Definitions
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item pl-2"
                                                        v-if="active_menu === 3 || active_menu === 3.1"
                                                        @click="setActive(3.1)">
                                                        <a class="nav-link" :class="active_menu == 3.1 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                University Status Definitions
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(4)">
                                                        <a class="nav-link" :class="active_menu == 4 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                When can I Submit my Claim?
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(5)">
                                                        <a class="nav-link" :class="active_menu == 5 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Submit a claim list
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(6)">
                                                        <a class="nav-link" :class="active_menu == 6 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Monitor the status of your claim
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(7)">
                                                        <a class="nav-link" :class="active_menu == 7 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Communicate with the University
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(11)">
                                                        <a class="nav-link" :class="active_menu == 11 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                How to Check if the University Has Responded
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(8)">
                                                        <a class="nav-link"
                                                            :class="active_menu == 8 ? 'active' : '' || active_menu == 8.1 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Checking Notifications
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item pl-2"
                                                        v-if="active_menu === 8 || active_menu === 8.1"
                                                        @click="setActive(8.1)">
                                                        <a class="nav-link" :class="active_menu == 8.1 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Inbox
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(9)">
                                                        <a class="nav-link" :class="active_menu == 9 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Monitor any issues raised by the University
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(10)">
                                                        <a class="nav-link" :class="active_menu == 10 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Rejected / Declined claims
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(12)">
                                                        <a class="nav-link" :class="active_menu == 12 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Report commission errors to the University
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(16)">
                                                        <a class="nav-link" :class="active_menu == 16 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                How to see your final claim list
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(15)">
                                                        <a class="nav-link" :class="active_menu == 15 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                How to approve your final claim list
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(17)">
                                                        <a class="nav-link" :class="active_menu == 17 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                How will the PO Information be sent to you?
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(18)">
                                                        <a class="nav-link" :class="active_menu == 18 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                How to download your final claim list
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(13)">
                                                        <a class="nav-link" :class="active_menu == 13 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                Submit a Claim for your ‘Branch Office(s)’
                                                            </div>
                                                        </a>
                                                    </li>
                                                    <li class="nav-item" @click="setActive(14)">
                                                        <a class="nav-link" :class="active_menu == 14 ? 'active' : ''">
                                                            <div class="tab_box">
                                                                How to submit a list from a Branch office?
                                                            </div>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div class="col-md-8 right_part">
                                            <div class="tab_content_components">
                                                <div class="tab-content">
                                                    <div class="tab-pane active" v-if="active_menu === 0">
                                                        <div class="guidelines">
                                                            <div class="head">Introduction</div>
                                                            <ul>
                                                                <li>
                                                                    Welcome to the Agent Commission Management System
                                                                    user guide. As an agent representing the {{
                                                                    cn(this.$store.state.site, 'university.name', 'Loading...') }} , you play a vital role in
                                                                    supporting our students' educational journey. This
                                                                    guide is designed to help you navigate the new
                                                                    system, an essential tool for uploading, managing
                                                                    and tracking commission claims efficiently.
                                                                </li>
                                                                <li>
                                                                    Our new system streamlines the process of managing
                                                                    commission, ensuring transparency and accuracy in
                                                                    payments while enhancing your overall experience as
                                                                    an agent. Here, you'll find comprehensive
                                                                    instructions, helpful tips, and troubleshooting
                                                                    support to empower you in using the system
                                                                    effectively. Our goal is to provide you with the
                                                                    resources you need to focus on what you do
                                                                    best—connecting students with exceptional
                                                                    opportunities at the {{ cn(this.$store.state.site, 'university.name', 'Loading...') }} .
                                                                </li>
                                                                <li>
                                                                    Thank you for your dedication and partnership.
                                                                </li>
                                                                <li>
                                                                    <strong><i>Agent Commission Team</i></strong>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 1">
                                                        <div class="guidelines">
                                                            <div class="head">Register</div>
                                                            <ul>
                                                                <li>
                                                                    You have already successfully registered with our
                                                                    new system. You did this using the link we provided,
                                                                    asking you to set your password.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 2">
                                                        <div class="guidelines">
                                                            <div class="head">Login</div>
                                                            <ul>
                                                                <li>
                                                                    To login to our system you must have the email
                                                                    address that you used to register and you must use
                                                                    the password that you set up during registration. If
                                                                    the password you set up is lost, you can reset your
                                                                    password by following these instructions:
                                                                </li>
                                                                <li>
                                                                    On your login screen, please click the
                                                                    <strong>‘Forgot Password’</strong> button (see
                                                                    Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/logintop.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    Once you click on this, you will have the option to
                                                                    reset your password (see Figure below).
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Note: You will need access to the registered
                                                                        email to reset your password.</strong>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/login2.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 3">
                                                        <div class="guidelines">
                                                            <div class="head">Claim Status Definitions</div>
                                                            <!-- <ul>
                                                            <li class="mb-2">
                                                                The University status for the submited claim definitions refers to the status of your agent claim once it has been submitted to the University. You can see the status of the claim by clicking on the 'view all claims' button and checking in the University status column. <br><br>
                                                                Please see the definitions below for more information:
                                                            </li>
                                                        </ul>  -->
                                                            <ul>
                                                                <li>
                                                                    The Claim Status for the submitted claim definitions
                                                                    refers to the status of your agent claim once it has
                                                                    been submitted to the University. You can see the
                                                                    status of the claim by clicking on the 'view all
                                                                    claims' button and checking in the Claim Status
                                                                    column.
                                                                </li>
                                                                <li class="mb-2">
                                                                    Please see the definitions below for more
                                                                    information:
                                                                </li>
                                                            </ul>
                                                            <ul class="definitions_ul">
                                                                <li>
                                                                    <strong>List Submitted:</strong> Indicates that the
                                                                    student list has been successfully submitted to the
                                                                    University. Once your list has been submitted, no
                                                                    further students can be added or changes made.
                                                                </li>
                                                                <li>
                                                                    <strong>Under Review:</strong> The status "Under
                                                                    Review" in the ‘Claim Status’ column signifies that
                                                                    the University is currently assessing your submitted
                                                                    student list.
                                                                </li>
                                                                <li>
                                                                    <strong>Validation Required:</strong> When the
                                                                    ‘Claim Status’ column displays "Validation
                                                                    Required," it indicates that the University has
                                                                    completed the review process and is awaiting your
                                                                    confirmation of the list and commission amount. At
                                                                    this stage, you need to check that all enrolled
                                                                    students are accurately reflected in the list. If
                                                                    you identify any missing students, please contact
                                                                    the University through the system or via email at <a
                                                                        :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                        {{$store.state.site.university.key_contact_email}}
                                                                    </a>. If there are no missing students and the list
                                                                    appears correct, click the "Approve Confirmed List"
                                                                    button to notify the University to proceed with your
                                                                    invoice.
                                                                </li>
                                                                <li>
                                                                    <strong>Validation Confirmed:</strong> After you
                                                                    confirm or approve the validated list, the
                                                                    University will generate a Purchase Order (PO)
                                                                    number. Once the PO number is issued, you may
                                                                    proceed with the status change to validation
                                                                    confirmed and notify the University of your
                                                                    agreement with the final list. This will allow the
                                                                    University to proceed to creating your PO number.
                                                                    Once this is in progress, the status will change to
                                                                    PO requisition (see below).
                                                                </li>
                                                                <li>
                                                                    <strong>Rejected:</strong> The "Rejected" status
                                                                    indicates that the University has determined not to
                                                                    offer commission for the submitted list.
                                                                </li>
                                                                <li>
                                                                    <strong>Adjusted Manually:</strong> If the ‘List
                                                                    Status’ column shows "Adjusted Manually," it
                                                                    indicates that the University has manually updated
                                                                    or changed the status of the list, due to specific
                                                                    or exceptional circumstances. A reason will be given
                                                                    as to why this has been changed by the University.
                                                                </li>
                                                                <li>
                                                                    <strong>PO Requisition:</strong> Once you confirm
                                                                    your list and the amount, the status changes to 'PO
                                                                    Requisition,' this means that the University is in
                                                                    the process of creating the PO number and will
                                                                    contact you when this is ready and you can invoice
                                                                    us.
                                                                </li>
                                                                <li>
                                                                    <strong>PO Issued:</strong> The list status is set
                                                                    to 'PO Issued' once the University issues the PO for
                                                                    your claim. The information that needs to be
                                                                    included in your invoice, including the PO number,
                                                                    will be sent as a separate email from
                                                                    <a
                                                                        :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                        {{$store.state.site.university.key_contact_email}}
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <strong>Communications/Notifications/Email:</strong><br><br>
                                                                    <ul>
                                                                        <li>
                                                                            a.&nbsp;&nbsp;Communications - are messages
                                                                            sent through the system that you can view
                                                                            within the ‘Inbox’ function of the system.
                                                                        </li>
                                                                        <li>
                                                                            b.&nbsp;&nbsp;Notifications - are alerts to
                                                                            communications that the University has sent
                                                                            you. These are always limited to the ‘bell
                                                                            icon’ located in the top right-hand corner
                                                                            of your screen.
                                                                        </li>
                                                                        <li>
                                                                            c&nbsp;&nbsp; Emails - are messages that the
                                                                            University has sent to you, to your
                                                                            registered email account.
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 3.1">
                                                        <div class="guidelines">
                                                            <div class="head">University Status Definitions</div>
                                                            <!-- <ul>
                                                            <li class="mb-2">
                                                                The university status definitions refer to the status of individual student claims within your agent claim once it has been submitted to the University. You can see the status of the claim by clicking on the specific intake from the 'view all claims' button and checking in the University status column. <br><br>
                                                                Please see the definitions below for more information:
                                                            </li>
                                                        </ul> -->
                                                            <ul>
                                                                <li>
                                                                    The university status definitions refer to the
                                                                    status of individual student claims within your
                                                                    agent claim once it has been submitted to the
                                                                    University. You can see the status of the claim by
                                                                    clicking on the specific intake from the 'view all
                                                                    claims' button and checking in the University status
                                                                    column.
                                                                </li>
                                                                <li class="mb-2">
                                                                    Please see the definitions below for more
                                                                    information:
                                                                </li>
                                                            </ul>
                                                            <ul class="definitions_ul">
                                                                <li>
                                                                    <strong>Pending:</strong> The Claim has been
                                                                    submitted and awaiting for the university's
                                                                    assessment.
                                                                </li>
                                                                <li>
                                                                    <strong>In Process:</strong> This status indicates
                                                                    that the university is assessing the claim, and the
                                                                    status will be updated shortly.
                                                                </li>
                                                                <li>
                                                                    <strong>On Hold:</strong> The "On Hold" status
                                                                    indicates that the University is investigating your
                                                                    claim. Often, it means that the University requires
                                                                    additional information or evidence to proceed with
                                                                    the case. Once the issue is resolved, the status
                                                                    will be updated to either "Approved" or "Declined."
                                                                </li>
                                                                <li>
                                                                    <strong>Approved:</strong> This status signifies
                                                                    that the commission for the student has been
                                                                    accepted.
                                                                </li>
                                                                <li>
                                                                    <strong>Contact Agent:</strong> This means there is
                                                                    concern regarding a claim, or a specific student
                                                                    within the claim. In this case, the University will
                                                                    reach out to you shortly. Please keep an eye on your
                                                                    emails and the University system for updates.
                                                                </li>
                                                                <li>
                                                                    <strong>Declined:</strong> This indicates that the
                                                                    University has decided not to proceed with the
                                                                    commission claim for the student. You can view the
                                                                    reason for this decision by clicking the (i) icon in
                                                                    the remarks column.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 4">
                                                        <div class="guidelines">
                                                            <div class="head">When can I Submit my Claim?</div>
                                                            <ul>
                                                                <li>
                                                                    As a registered agent for the {{ cn(this.$store.state.site, 'university.name', 'Loading...')
                                                                    }} , you will receive an email notification when the
                                                                    system opens, inviting you to submit your students'
                                                                    information via the Agent Commission Management
                                                                    System.
                                                                </li>
                                                                <li>
                                                                    Look for the email from
                                                                    <strong> <a
                                                                            :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                            {{$store.state.site.university.key_contact_email}}
                                                                        </a></strong> to
                                                                    confirm that submissions are open. The email will
                                                                    have the subject line: <strong>'{{
                                                                        cn(this.$store.state.site, 'university.name', 'Loading...') }} - Commission - Please
                                                                        submit your commission claim.'</strong>
                                                                </li>
                                                                <li>
                                                                    Please note that the system will only be open for a
                                                                    limited amount of time to allow you to submit your
                                                                    claim. These dates will be noted in the email. You
                                                                    will only be able to submit your claim list during
                                                                    this period, so prompt action is required.
                                                                </li>
                                                                <li>
                                                                    Once you’ve received this email, please follow the
                                                                    steps to upload and submit your student list.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 5">
                                                        <div class="guidelines">
                                                            <div class="head">Submit a claim list</div>
                                                            <ul>
                                                                <li>
                                                                    To submit a claim, Log in to the system using your
                                                                    login credentials, (using your registered email
                                                                    address and the password that you set up when
                                                                    registering on the system).
                                                                </li>
                                                                <li>
                                                                    Follow the steps:
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Navigate to the
                                                                    <strong>Submit Your Claim</strong> tab. (See Figure
                                                                    1.1)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.1.png')">
                                                                        <div class="mt-2">Figure 1.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Click on the
                                                                    <strong>Intake.</strong> (see Figure 1.2 - there
                                                                    should only be one intake).
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Note: Please ensure you submit the list
                                                                        within the timeframe specified in the Submission
                                                                        Timeline column . Submissions will not be
                                                                        accepted after the deadline has passed.</strong>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.2n.png')">
                                                                        <div class="mt-2">Figure 1.2</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> To upload your claim list,
                                                                    please click on the <strong>Add Students</strong>
                                                                    button. (see Figure 1.3)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.3.png')">
                                                                        <div class="mt-2">Figure 1.3</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    From here, there are two options for importing or
                                                                    uploading your student list: you can either
                                                                    <strong>add students manually, one by one or import
                                                                        the list from an Excel file.</strong>
                                                                </li>
                                                            </ul>
                                                            <ul class="option_ul">
                                                                <li>
                                                                    <strong>Option 1:</strong> To <strong>add students
                                                                        manually</strong>, enter the required
                                                                    information for each student. Click the (+) plus
                                                                    icon to add more students as needed (see Figure
                                                                    1.3.1). Once the list is complete, click
                                                                    <strong>Save</strong> to store the student details.
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Please note that the "Student ID" field
                                                                        refers to the student’s {{ cn(this.$store.state.site, 'university.name', 'Loading...') }}
                                                                        application number. </strong>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.3.1.png')">
                                                                        <div class="mt-2">Figure 1.3.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Option 2:</strong> To <strong>import the
                                                                        student list from an Excel file,</strong> please
                                                                    follow these steps:
                                                                </li>
                                                            </ul>
                                                            <ul class="option_2_ul">
                                                                <li>
                                                                    Click on the <strong>‘Import Excel’</strong> button
                                                                    (see Figure 1.3.2).
                                                                </li>
                                                                <div class="img_guide mt-3 mb-2">
                                                                    <img
                                                                        :src="url('static/agent/user_guide/fig_1.3.2.png')">
                                                                    <div class="mt-2">Figure 1.3.2</div>
                                                                </div>
                                                                <li>
                                                                    <strong>Download</strong> the sample Excel template
                                                                    to help minimize errors (see Figure 1.3.3). Please
                                                                    read the instructions carefully before starting to
                                                                    work on the file.
                                                                </li>
                                                                <div class="img_guide mt-3 mb-2">
                                                                    <img
                                                                        :src="url('static/agent/user_guide/fig_1.3.3nn.png')">
                                                                    <div class="mt-2">Figure 1.3.3</div>
                                                                </div>
                                                                <li>
                                                                    Do not edit/remove the <strong>header
                                                                        section</strong> of the Excel file. Changing
                                                                    anything from the first row may cause issues when
                                                                    you upload the file. (see Figure 1.3.4).
                                                                </li>
                                                                <div class="img_guide mt-3 mb-2">
                                                                    <img
                                                                        :src="url('static/agent/user_guide/fig_1.3.4n.png')">
                                                                    <div class="mt-2">Figure 1.3.4</div>
                                                                </div>
                                                                <li>
                                                                    Fill in the <strong>required student
                                                                        information</strong> (student_id / ucas_id,
                                                                    first_name, last_name, country_of_domicile) in the
                                                                    Excel file.
                                                                    <div class="text-warning mt-1">
                                                                        <strong>Please note that the "Student ID" field
                                                                            refers to the student’s {{
                                                                            cn(this.$store.state.site, 'university.name', 'Loading...') }} application number.
                                                                        </strong>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    Then upload the completed file by clicking or
                                                                    dragging and dropping it into the file upload
                                                                    section (see Figure 1.3.5).
                                                                </li>
                                                                <div class="img_guide mt-3 mb-2">
                                                                    <img
                                                                        :src="url('static/agent/user_guide/fig_1.3.5nn.png')">
                                                                    <div class="mt-2">Figure 1.3.5</div>
                                                                </div>
                                                                <p class="mt-2">
                                                                    Once you have uploaded the file, the system will
                                                                    then automatically show you a preview of the data
                                                                    (see Figure 1.3.6). If this does not automatically
                                                                    appear, there will be an error in the format of the
                                                                    upload. If so, please review the spreadsheet to
                                                                    ensure it has all of the correct fields and columns
                                                                    as per the downloaded example file. Common errors
                                                                    including checking that you have not used any
                                                                    acronyms for country names e.g. UAE should be
                                                                    written as United Arab Emirates and that there are
                                                                    no symbols included in the student ID or UCAS ID
                                                                    numbers such as / or -.
                                                                <div class="text-warning mt-1">
                                                                    <strong> If you have any issues at this stage,
                                                                        please email
                                                                        <u> <a
                                                                                :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                                {{$store.state.site.university.key_contact_email}}
                                                                            </a></u>.</strong>
                                                                </div>
                                                                </p>
                                                            </ul>
                                                            <div class="border_line">&nbsp;</div>
                                                            <div class="head mt-1">Edit or Delete your list</div>
                                                            <ul>
                                                                <li>
                                                                    Please feel free to edit or delete entries as needed
                                                                    from the imported data preview section (see Figure
                                                                    1.3.6).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.3.6n.png')">
                                                                        <div class="mt-2">Figure 1.3.6</div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                            <div class="border_line">&nbsp;</div>
                                                            <div class="head mt-1">Confirm your list upload</div>
                                                            <ul>
                                                                <li>
                                                                    Once you are happy with the list, click on
                                                                    <strong>Process to Upload Data.</strong> (see Figure
                                                                    1.3.7).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.3.7n.png')">
                                                                        <div class="mt-2">Figure 1.3.7</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>This will save your data in the system
                                                                        before you submit it to the University.</strong>
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Note: During this process please ensure that
                                                                        you followed the Guidelines (shown on the
                                                                        left-hand side of the screen (referred to Figure
                                                                        1.3.5)) and your uploaded files are in Excel
                                                                        format.</strong>
                                                                </li>
                                                                <div class="border_line">&nbsp;</div>
                                                                <li class="mt-1">
                                                                    <strong>Step 4: Submit your list to the
                                                                        University</strong>
                                                                </li>
                                                                <li>
                                                                    After the student list is uploaded, and you save the
                                                                    list, the screen will automatically refresh and
                                                                    present you with a ‘Submit’ option, where you’ll see
                                                                    a button labeled <strong>'Submit Your List’ at the
                                                                        top of the screen.</strong> Click this button to
                                                                    submit your list to the University (see Figure 1.4).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.4nn.png')">
                                                                        <div class="mt-2">Figure 1.4</div>
                                                                    </div>
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Note: Please ensure you submit the list
                                                                        before the deadline. You can see the submission
                                                                        deadline and track the Claim Status of the
                                                                        Submitted Claim in the system (see Figures 1.5 &
                                                                        1.6). </strong>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_1.5nn.png')">
                                                                        <div class="mt-2">Figure 1.5</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.2nnn.png')">
                                                                        <div class="mt-2">Figure 1.6</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    Once your list is submitted, it cannot be edited,
                                                                    and additional lists cannot be submitted - so please
                                                                    ensure it is complete before you click on ‘Submit
                                                                    your list’. You can contact the University if you
                                                                    need to make any amendments. <strong>Please note
                                                                        that your list will not be submitted to the
                                                                        University unless you click the 'Submit Your
                                                                        List' button.</strong> <br>
                                                                    Once your list has been <strong>submitted,</strong>
                                                                    the University will begin the process of checking
                                                                    all of the University claims and will contact you in
                                                                    due course.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 6">
                                                        <div class="guidelines">
                                                            <div class="head">Monitor the status of your claim</div>
                                                            <ul>
                                                                <li>
                                                                    Once the student list is successfully submitted you
                                                                    will receive a submission confirmation email and
                                                                    system notification. You can track the claim status
                                                                    by logging into your account.
                                                                </li>
                                                                <li>
                                                                    To track the progress of the claim, please follow
                                                                    these steps:
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Go to the <strong>View All
                                                                        Claims</strong> tab (see Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Following the intake, you
                                                                    can see ‘What’s the progress of the intake’ in the
                                                                    <strong>Claim Status</strong> column (see Figure
                                                                    2.2).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.2nn2n.png')">
                                                                        <div class="mt-2">Figure 2.2</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> Click on the specific
                                                                    <strong>Intake</strong> to check the university
                                                                    status for each student. (see Figure 2.3).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.3nn.png')">
                                                                        <div class="mt-2">Figure 2.3</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 4:</strong> There, you will find the
                                                                    submitted student list with a column labeled <strong
                                                                        @click="setActive(3.1)"
                                                                        class="text-primary hand">“University
                                                                        Status”</strong> which displays the updates of
                                                                    each student's application. (see Figure 2.4)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.4n.png')">
                                                                        <div class="mt-2">Figure 2.4</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong class="text-warning">Note: The University
                                                                        Status column reflects the University’s
                                                                        decision.</strong>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 7">
                                                        <div class="guidelines">
                                                            <div class="head">Communicate with the University regarding
                                                                your whole Claim</div>
                                                            <ul>
                                                                <li>
                                                                    You can communicate with the University about any
                                                                    'individual students' or the 'full claim' list via
                                                                    the system.
                                                                </li>
                                                                <li>
                                                                    Please follow the steps to communicate with the
                                                                    university regarding your whole claim:
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Go to the <strong>View All
                                                                        Claims</strong> tab (referring to Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Click on the
                                                                    <strong>message icon</strong> (speech bubble) in the
                                                                    <strong>Action column</strong> for a specific
                                                                    Intake. This will open a communication panel. (see
                                                                    Figure 3.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.1n.png')">
                                                                        <div class="mt-2">Figure 3.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> Click on the <strong>Add
                                                                        New</strong> button of the communication panel
                                                                    (see Figure 3.2).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.2.png')">
                                                                        <div class="mt-2">Figure 3.2</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 4: Enter your message, Select type, and
                                                                        Add attachments</strong> if any, then save. (see
                                                                    Figure 3.3)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.3.png')">
                                                                        <div class="mt-2">Figure 3.3</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    The University will receive your message and can
                                                                    leave a reply for you on the same panel.
                                                                </li>
                                                                <li>
                                                                    <strong>To add attachments:</strong>
                                                                </li>
                                                            </ul>
                                                            <ul>
                                                                <li>
                                                                    1. Click on the <strong>Choose File</strong> (see
                                                                    Figure 3.3.1) and select the file you would like to
                                                                    attach.
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.3.1.png')">
                                                                        <div class="mt-2">Figure 3.3.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    2. Make sure the file is no larger than 5MB.
                                                                </li>
                                                                <li>
                                                                    3. File extensions must be .png, .jpg, .pdf, .xlsx,
                                                                    .xls, .doc, .docx, .csv, or .txt.
                                                                </li>
                                                            </ul>
                                                            <div class="border_line">&nbsp;</div>
                                                            <div class="head mt-1">Communicate with the University
                                                                regarding a Particular Student</div>
                                                            <ul>
                                                                <li>
                                                                    Please follow the steps to communicate with the
                                                                    university regarding a particular student.
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Navigate to the
                                                                    <strong>View All Claims</strong> tab (referring to
                                                                    Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Click on the specific
                                                                    <strong>Intake</strong> (refer to Figure 2.3).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.3nn.png')">
                                                                        <div class="mt-2">Figure 2.3</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> In the Claim List tab,
                                                                    click the <strong>message icon</strong> (speech
                                                                    bubble) in the row of the student for whom you want
                                                                    to communicate with the university (see Figure
                                                                    below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/comms_regarding_particular_student2.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 4:</strong> Click on the <strong>Add
                                                                        New</strong> button of the communication panel
                                                                    (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/comms_regarding_particular_student3.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                            <ul class="mt-3">
                                                                <li class="text-warning">
                                                                    <strong>
                                                                        Note: All communications can be accessed in the
                                                                        <strong @click="setActive(8.1)"
                                                                            class="text-primary hand">Inbox</strong> tab
                                                                        (see Figure below).
                                                                    </strong>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.3.2.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 11">
                                                        <div class="guidelines">
                                                            <div class="head">How to Check if the University Has
                                                                Responded to Communications</div>
                                                            <ul>
                                                                <li>
                                                                    You will receive a notification when the University
                                                                    replies to your message.
                                                                </li>
                                                                <li>
                                                                    To track any messages:
                                                                </li>
                                                            </ul>
                                                            <br>
                                                            <ul class="has_responded_ul">
                                                                <li>
                                                                    Check your <strong @click="setActive(8)"
                                                                        class="text-primary hand">Notifications</strong>
                                                                    (see Figure 4.1).
                                                                </li>
                                                                <li>
                                                                    Or visit the <strong @click="setActive(8.1)"
                                                                        class="text-primary hand">Inbox</strong> tab
                                                                    (see Figure 4.2).
                                                                </li>
                                                                <li>
                                                                    Open the communication thread either by clicking the
                                                                    notification <strong>‘bell icon’</strong> or by
                                                                    clicking the message in the inbox tab, related to
                                                                    rejected or declined cases, where you will find the
                                                                    University’s responses (<span @click="setActive(8)"
                                                                        class="text-primary hand">see Figures 4.1 &
                                                                        4.3</span>).
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 8">
                                                        <div class="guidelines">
                                                            <div class="head">Checking Notifications</div>
                                                            <ul>
                                                                <li>
                                                                    The University may send you notifications and
                                                                    communications in the system, especially if there is
                                                                    an issue with a particular student or groups of
                                                                    students. You will receive an email, letting you
                                                                    know that a notification has been sent to you in the
                                                                    system. You will need to login to the system to
                                                                    review the notification (a link will be embedded in
                                                                    the body of the email). You can view the message, by
                                                                    clicking the ‘bell icon’ on the top right-hand
                                                                    corner of your screen (please see Figure 4.1).
                                                                </li>
                                                                <li>
                                                                    The ‘bell icon’ will have a number within it,
                                                                    letting you know how many messages you have from the
                                                                    University. Messages will appear in a list. You will
                                                                    need to click on the message that you wish to see.
                                                                </li>
                                                                <li>
                                                                    Here is how you can find communications from the
                                                                    University regarding any issues:
                                                                </li>
                                                                <li>
                                                                    To check your notifications, <strong>click the
                                                                        ‘bell’ icon</strong> (see Figure 4.1)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.1n.png')">
                                                                        <div class="mt-2">Figure 4.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    You will see the message listed in a pop-up box on
                                                                    the right-hand side of the screen (see Figure
                                                                    below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.1n2.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    Once you click the message, it will appear in a
                                                                    dialogue box on the top right-hand corner of your
                                                                    screen (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.1n3.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    You can 'add a reply' to that message from here by
                                                                    clicking on the <strong>Add a Reply</strong> button
                                                                    (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.1n4.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 8.1">
                                                        <div class="guidelines">
                                                            <div class="head">Inbox</div>
                                                            <ul>
                                                                <li>
                                                                    You can also view communications from the
                                                                    University, by clicking on the
                                                                    <strong>‘Inbox’</strong> Tab. You will be presented
                                                                    with a list of communications (see figures 4.2 &
                                                                    4.3).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.2.png')">
                                                                        <div class="mt-2">Figure 4.2</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    To open the <strong>communication thread</strong>
                                                                    click on the magnifying glass icon, see Figure 4.3).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.3.png')">
                                                                        <div class="mt-2">Figure 4.3</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Add a reply</strong> to the University as
                                                                    required (see Figure 4.4).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_4.4.png')">
                                                                        <div class="mt-2">Figure 4.4</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    The University might ask for documents to help
                                                                    resolve any issues. You can add these as
                                                                    attachments:
                                                                </li>
                                                            </ul>
                                                            <ul class="inbox_ul">
                                                                <li>
                                                                    Click on <strong>Add Reply</strong> then
                                                                    <strong>Choose File</strong> (see Figure 4.4.1).
                                                                </li>
                                                                <div class="img_guide mt-3">
                                                                    <img
                                                                        :src="url('static/agent/user_guide/fig_4.4.1.png')">
                                                                    <div class="mt-2">Figure 4.4.1</div>
                                                                </div>
                                                                <li>
                                                                    Make sure the file is not larger than 5MB.
                                                                </li>
                                                                <li>
                                                                    File extensions must be .png, .jpg, .pdf, .xlsx,
                                                                    .xls, .doc, .docx, .csv, or .txt.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 9">
                                                        <div class="guidelines">
                                                            <div class="head">Monitor any issues raised by the
                                                                University.</div>
                                                            <ul>
                                                                <li>
                                                                    You can track the progress of any issues raised by
                                                                    the University.
                                                                </li>
                                                                <li>
                                                                    To track an issue, please follow the steps:
                                                                </li>
                                                            </ul>
                                                            <br>
                                                            <ul class="monitored_ul">
                                                                <li>
                                                                    1. Go to <strong>the View All Claims</strong> tab
                                                                    (refer to Figure 2.1)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    2. Click on the specific <strong>Intake</strong>
                                                                    (refer to Figure 2.3).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.3nn.png')">
                                                                        <div class="mt-2">Figure 2.3</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    3. Check the <strong @click="setActive(3.1)"
                                                                        class="text-primary hand">University
                                                                        Status</strong> column in the Submitted Student
                                                                    List table. (refer to Figure 2.4)
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.4n.png')">
                                                                        <div class="mt-2">Figure 2.4</div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                            <br>
                                                            <ul>
                                                                <li class="text-warning">
                                                                    <strong>Note: The <strong @click="setActive(3.1)"
                                                                            class="text-primary hand">University
                                                                            Status</strong> column represents the
                                                                        decision by the University. If there are any
                                                                        issues the university will contact you in the
                                                                        system via the <strong @click="setActive(8.1)"
                                                                            class="text-primary hand">Inbox</strong> or
                                                                        <strong @click="setActive(8)"
                                                                            class="text-primary hand">Notifications.</strong></strong>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 10">
                                                        <div class="guidelines">
                                                            <div class="head">Rejected / declined claims</div>
                                                            <ul>
                                                                <li>
                                                                    A claim can be rejected by the University for a
                                                                    variety of reasons. You can communicate with the
                                                                    University within the system or email the commission
                                                                    team via <a
                                                                        :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                        {{$store.state.site.university.key_contact_email}}
                                                                    </a> regarding
                                                                    any rejected / declined claims.
                                                                </li>
                                                                <li>
                                                                    To communicate via the system, please follow the
                                                                    steps as described in the <strong
                                                                        @click="setActive(7)"
                                                                        class="text-primary hand">Communicate with the
                                                                        University</strong> section of the User Guide.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 12">
                                                        <div class="guidelines">
                                                            <div class="head">Report commission errors to the University
                                                            </div>
                                                            <ul>
                                                                <li>
                                                                    If you think that the commission amount may be
                                                                    incorrect or there are any errors, please contact
                                                                    the University promptly to clarify this. Please
                                                                    refer to the <strong @click="setActive(7)"
                                                                        class="text-primary hand">Communicate with the
                                                                        University regarding your whole Claim / a
                                                                        Particular Student</strong> section of the
                                                                    handbook to see how you can report any errors
                                                                    regarding any intake or any student.
                                                                </li>
                                                                <li>
                                                                    Here’s how to report a commission error to the
                                                                    University:
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Go to the <strong>View All
                                                                        Claims</strong> tab (see Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Click the <strong>message
                                                                        icon</strong> (speech bubble) in the
                                                                    <strong>Action column</strong> for the specific
                                                                    Intake with the commission error. This will open the
                                                                    communication panel (see Figure 3.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.1n.png')">
                                                                        <div class="mt-2">Figure 3.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> In the communication panel,
                                                                    click the <strong>Add New</strong> button (see
                                                                    Figure 3.2).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.2.png')">
                                                                        <div class="mt-2">Figure 3.2</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 4: Enter your message, select the
                                                                        message type, and attach any relevant
                                                                        documents</strong>, then click save (see Figure
                                                                    3.3).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_3.3.png')">
                                                                        <div class="mt-2">Figure 3.3</div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                            <br>
                                                            <ul>
                                                                <li class="text-warning">
                                                                    <strong>The University will receive your message and
                                                                        respond in the same panel.</strong>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 16">
                                                        <div class="guidelines">
                                                            <div class="head">How to see your final claim list</div>
                                                            <ul>
                                                                <li>
                                                                    Once the University completes the reviewing process,
                                                                    you will be notified via email and the bell
                                                                    notification. You can then access the list of
                                                                    confirmed students by following the steps:
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Navigate to the
                                                                    <strong>View All Claims</strong> tab (refer to
                                                                    Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Select the relevant
                                                                    <strong>Intake</strong> (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.3n2n.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> When the list opens, you
                                                                    will see your original submitted list on the ‘claim
                                                                    list’ tab and if you click on the <strong>Confirmed
                                                                        List</strong> tab you can see the list which the
                                                                    University has checked and approved (see the Figure
                                                                    below).
                                                                </li>
                                                                <li>
                                                                    If you believe there are any <strong
                                                                        @click="setActive(12)"
                                                                        class="text-primary hand">errors</strong>,
                                                                    please contact the University.
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/approve_final_claim1nnn.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 15">
                                                        <div class="guidelines">
                                                            <div class="head">How to approve your final claim list</div>
                                                            <ul>
                                                                <li>
                                                                    Once the University completes the review process,
                                                                    you will be notified via email and the bell
                                                                    notification. You can then access the list of
                                                                    confirmed students by following the steps below. If
                                                                    you agree with the list and commission amount, you
                                                                    can approve it. Please note that, once approved, you
                                                                    will not be able to claim any additional students
                                                                    outside of this list.
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Navigate to the
                                                                    <strong>View All Claims</strong> tab (refer to
                                                                    Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Select the relevant
                                                                    <strong>Intake</strong> (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.3n2n.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> When the list opens, click
                                                                    on the <strong>Confirmed List</strong> tab (see
                                                                    Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/approve_final_claim1nnn.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 4:</strong> Click on the <strong>check
                                                                        box</strong> to accept the University Approved
                                                                    List for Commission (see the Figure below).
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Note: You might need to scroll down to find
                                                                        the check box.</strong>
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/approve_final_claim_checknn.png')">
                                                                    </div>
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>This will enable a Confirm Approved List
                                                                        button.</strong>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 5:</strong> Now, click on the
                                                                    <strong>Confirmed Approved List</strong> button to
                                                                    confirm the list (See figure below).
                                                                </li>
                                                                <li class="text-warning">
                                                                    This will notify the University that you are happy
                                                                    with the list, there are no more amendments and you
                                                                    are ready to proceed to invoicing.
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/approve_final_claim2nnn.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 17">
                                                        <div class="guidelines">
                                                            <div class="head">How will the PO Information be sent to
                                                                you?</div>
                                                            <ul>
                                                                <li>
                                                                    The University will send this information via email
                                                                    outside of the system. The email will come from
                                                                    <a
                                                                        :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                        {{$store.state.site.university.key_contact_email}}
                                                                    </a> and will include
                                                                    details of the PO number, what to include on the
                                                                    invoice, and where to send the final invoice for
                                                                    payment processing.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 18">
                                                        <div class="guidelines">
                                                            <div class="head">How to download your final claim list
                                                            </div>
                                                            <ul>
                                                                <li>
                                                                    You can access and download the approved students
                                                                    list by following these steps:
                                                                </li>
                                                                <li>
                                                                    <strong>Step 1:</strong> Navigate to the
                                                                    <strong>View All Claims</strong> tab (refer to
                                                                    Figure 2.1).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.1.png')">
                                                                        <div class="mt-2">Figure 2.1</div>
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 2:</strong> Select the relevant
                                                                    <strong>Intake</strong> (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/fig_2.3n2n.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 3:</strong> When the list opens, click
                                                                    on the <strong>Confirmed list</strong> tab (see the
                                                                    Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/approve_final_claim1nnn.png')">
                                                                    </div>
                                                                </li>
                                                                <li>
                                                                    <strong>Step 4:</strong> From this list, you can
                                                                    access the final claim list. To download, click the
                                                                    <strong>download</strong> icon and save it as an
                                                                    Excel file (see Figure below).
                                                                </li>
                                                                <li>
                                                                    <div class="img_guide mt-3">
                                                                        <img
                                                                            :src="url('static/agent/user_guide/approve_final_claim_downloadnnn.png')">
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 13">
                                                        <div class="guidelines">
                                                            <div class="head">Submit a Claim for your ‘Branch Office(s)’
                                                            </div>
                                                            <ul>
                                                                <li>
                                                                    If your business has multiple branches and the
                                                                    University has issued different agent codes for each
                                                                    office, please contact the University to ensure that
                                                                    all branch offices are properly tagged under your
                                                                    account. You can do this by emailing <a
                                                                        :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                        {{$store.state.site.university.key_contact_email}}
                                                                    </a>.
                                                                </li>
                                                                <li>
                                                                    You can either provide dedicated login credentials
                                                                    for your branch offices (which you will be required
                                                                    to request from the University by email), enabling
                                                                    them to submit the enrolled students' lists or you
                                                                    can choose to import the lists from your main
                                                                    account.
                                                                </li>
                                                                <li>
                                                                    Your branch offices can upload their list and track
                                                                    their students' status.
                                                                </li>
                                                                <li>
                                                                    If you choose to provide login credentials, branch
                                                                    office users can submit their students' lists to the
                                                                    main account for review and approval and track their
                                                                    status through their accounts.
                                                                </li>
                                                                <li>
                                                                    <strong>However, branches are not permitted to
                                                                        submit the student lists directly to the
                                                                        University. These will firstly go to the main
                                                                        account and then they will have final oversight
                                                                        to submit the list to the University.</strong>
                                                                </li>
                                                                <li>
                                                                    Only the main account (Head office) has the
                                                                    authority to submit and communicate directly with
                                                                    the University.
                                                                </li>
                                                                <li>
                                                                    If you would like to provide login credentials to
                                                                    any branch offices, please contact the University at
                                                                    <a
                                                                        :href="'mailto:' + $store.state.site.university.key_contact_email">
                                                                        {{$store.state.site.university.key_contact_email}}
                                                                    </a>.
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div class="tab-pane active" v-if="active_menu === 14">
                                                        <div class="guidelines">
                                                            <div class="head">How to submit a list from a Branch office?
                                                            </div>
                                                            <ul>
                                                                <li>
                                                                    Once you receive the login credentials from the
                                                                    University and successfully log in after initial
                                                                    setup, you can import the student list to the
                                                                    system.
                                                                </li>
                                                                <li class="text-warning">
                                                                    <strong>Note: Branch offices are not permitted to
                                                                        submit the student lists directly to the
                                                                        University. Only the main account (Head office)
                                                                        has the authority to submit and communicate
                                                                        directly with the University.</strong>
                                                                </li>
                                                                <li>
                                                                    Follow the steps of <strong @click="setActive(5)"
                                                                        class="text-primary hand">“How do you upload a
                                                                        list and submit it?”</strong>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
</template>

<script>

    import MainLayout from './MainLayout.vue';
    import feather from 'feather-icons';
    import { StarIcon, AwardIcon } from 'vue-feather-icons'
    import { BAlert } from 'bootstrap-vue-next'

    export default {
        name: 'UserGuideline',
        metaInfo: {
            titleTemplate: ' %s | User Guideline'
        },
        components: {
            MainLayout,
            BAlert,
            StarIcon, AwardIcon
        },
        data: () => {
            return {
                active_menu: 0,
            };
        },
        created() {
            // this.auth_user = this.$store.state.site.auth_user
            this.setup_urls();
        },
        methods: {
            setActive(tabNumber) {
                this.active_menu = tabNumber;
            }
        },
        computed: {
            store_auth_user: function () {
                return this.cn(this.$store.state, 'site.auth_user', null);
            }
        },
        created: function () {
            this.setup_urls();
        },
        mounted: function () {
            feather.replace();
        }
    }
</script>

<style>
    /* .user_guideline .horizontal-menu-wrapper{
	display: none;
} */
    .user_guideline .content-wrapper {
        margin-top: 21px;
    }

    .horizontal-layout.navbar-floating:not(.blank-page) .app-content {
        padding: calc(2rem + 4.45rem* 2 + 1.3rem) 2rem 0 2rem !important;
    }

    html .user_guideline .content.app-content {
        padding: calc(0rem + 4.45rem + 1.3rem) 2rem 0 !important;
    }

    .user_guideline .guide_box {
        background: #fff;
        border-radius: 0.357rem;
        color: #625f6e;
        font-weight: 500;
    }

    .user_guideline .guide_box .box_top {
        background: #6966af;
        padding: 4rem;
        border-top-left-radius: 0.357rem;
        border-top-right-radius: 0.357rem;
        color: #fff;
        font-size: .95rem;
    }

    .user_guideline .guide_box .box_top h1 {
        font-size: 2.15rem;
        /*     margin-bottom: 21px; */
        font-weight: 600;
        color: #fff;
        margin-bottom: 0;
    }

    .user_guideline .guide_box .box_top p {
        color: #D5D5D5;
        font-weight: 500;
    }

    .user_guideline .guide_box .box_top .search_box {
        position: relative;
        display: flex;
        width: 100%;
    }

    .user_guideline .guide_box .box_top .search_box .left {
        width: calc(100% - 30px);
    }

    .user_guideline .guide_box .box_top .search_box .right {
        width: 30px;
        text-align: end;
    }

    .user_guideline .guide_box .box_top .search_box .fa-search {
        position: absolute;
        right: 2.15rem;
        top: 0;
        background: #e6e2ff;
        color: #472884;
        width: 2.1rem;
        height: 2.1rem;
        line-height: 2.1rem;
        text-align: center;
        border-radius: 0.357rem;
        font-size: 1rem;
        margin: 0.3rem;
        cursor: pointer;
    }

    .user_guideline .guide_box .box_top .search_box .fa-info-circle {
        color: #472884;
        font-size: 1.5rem;
        margin-top: .5rem;
    }

    .user_guideline .guide_box .box_top .img_box {
        position: relative;
        text-align: -webkit-center;
    }

    .user_guideline .guide_box .box_top .img_box .guide_book_shad {
        /* width: 59%;
    position: absolute;
    left: 21%;
    margin-top: 1%; */

        width: 12rem;
        height: 8rem;
        position: absolute;
        margin-top: -1.9rem;
        opacity: 0.5;
    }

    .user_guideline .guide_box .box_top .img_box .guide_book {
        /* position: absolute;
    top: -42%;
    right: 22%;
    width: 39%;
    transform: rotate(15deg);
    margin-top: -9%; */

        position: absolute;
        width: 7rem;
        transform: rotate(15deg);
        margin-top: -3.15rem;
        margin-left: 4rem;
    }

    /* .user_guideline .guide_box .content_box .guideline_total {
    display: flex;
    height: 100vh;
    overflow: hidden;
}
.user_guideline .guide_box .content_box .guideline_total .left_part {
    width: 35%;
    background-color: #fff;
    padding: 1.25rem;
    box-sizing: border-box;
    position: fixed;
    height: 100vh;
    border-top-left-radius: .25rem;
    border-bottom-left-radius: .25rem;
}
.user_guideline .guide_box .content_box .guideline_total .left_part .scroll_bar {
    height: calc(100% - 10rem);
    padding-right: 10px;
}
.user_guideline .guide_box .content_box .guideline_total .right_part {
    margin-left: 35%;
    flex: 1;
    padding: 1.25rem;
    box-sizing: border-box;
    overflow-y: scroll;
    border-top-right-radius: .25rem;
    border-bottom-right-radius: .25rem;
    overflow-y: auto;
    padding-left: 0;
    position: absolute;
    width: calc(100% - 35%);
    background: #fff;
    height: auto;
    right: 0;
}
.user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav {
    height: calc(100% - 10rem);
    padding-right: 10px;
} */
    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav {
        position: sticky;
        top: 9rem;

        height: calc(100vh - 20rem);
        overflow-y: scroll;
    }

    .scroll_bar {
        overflow: scroll;
        overflow-x: hidden;
    }

    .scroll_bar::-webkit-scrollbar {
        width: 7px;
    }

    .scroll_bar::-webkit-scrollbar-track {
        background: #fff;
        border-radius: 5px;
    }

    .scroll_bar::-webkit-scrollbar-thumb {
        /*background: #00a8ff;*/
        background: linear-gradient(90deg, rgba(183, 180, 212, 1) 0%, rgb(165 164 181) 0%, #fff 75%);
        border-radius: 5px;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul {
        list-style-type: none;
        padding-left: 0;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li {
        border-bottom: 1px solid #e7e7eb;
        padding: .5rem 0 0.1rem;
        font-weight: 500;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li:first-child {
        padding-top: 0;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link.active {
        font-weight: 600;
        color: #6966af;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link .tab_box {
        height: 25px;
        display: inline-block;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link.active .tab_box {
        border-bottom: 2px solid #6966af;
        padding-bottom: 4px;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link .tab_box::after {
        display: block;
        content: '';
        border-bottom: solid 2px #6966af;
        transform: scaleX(0);
        transition: transform 300ms ease-in-out;
        padding-bottom: 4px;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link .tab_box:hover::after {
        transform: scaleX(1);
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link .tab_box::after {
        transform-origin: 0 50%;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part .tabs-section-nav ul li .nav-link.active .tab_box:hover::after {
        display: block;
        content: '';
        transform: scaleX(0);
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .tab_content_components {
        border-radius: 0.357rem;
        /* background: #f0f2f6;
    padding: 21px; */
        box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .tab_content_components .tab-content {
        padding: 21px;
        border-radius: 0.357rem;
        background: #fff;
    }

    .user_guideline .guide_box .content_box .guideline_total .left_part {
        /*     background: #f0f2f6; */
        box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
        padding: 21px;
        left: 14px;
        position: relative;

        position: sticky;
        top: 8rem;
        /*     height: calc(100vh - 17rem); */
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part {
        left: 14px;
    }

    .user_guideline .guide_box .content_box {
        padding: 4rem;
        font-size: .95rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul {
        list-style-type: none;
        padding-left: 0;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul li {
        margin-bottom: 2rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul li:last-child {
        margin-bottom: 0;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul li .img_guide {
        text-align: center;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul li:first-child .img_guide img {
        width: 70%;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul li .img_guide img {
        width: 100%;
        border: 1px solid #e5e5e5;
        padding: .5rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines ul li .img_guide .mt-2,
    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .img_guide .mt-2 {
        font-weight: 600;
    }

    .user_guideline .app-content.content {
        margin-bottom: 4rem;
    }

    .user_guideline .content-header.row .content-header-left {
        z-index: 11;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .head {
        font-size: 1.25rem;
        font-weight: 600;
        margin-bottom: 2rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .sub_head {
        font-size: 1rem;
        font-weight: 600;
        margin-bottom: 2rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .definitions_ul {
        list-style-type: auto;
        margin-left: 3rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .definitions_ul li {
        padding-left: 1rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .definitions_ul li:nth-child(9) ul {
        margin-left: 1.5rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .option_ul {
        margin-left: 3rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .option_2_ul,
    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .inbox_ul,
    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .monitored_ul,
    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .has_responded_ul {
        list-style-type: auto;
        margin-left: 3rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .option_2_ul .img_guide,
    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .inbox_ul .img_guide {
        text-align: center;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .option_2_ul .img_guide img,
    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .inbox_ul .img_guide img {
        width: 100%;
        border: 1px solid #e5e5e5;
        padding: .5rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .monitored_img_ul li .img_guide img {
        width: 100% !important;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .border_line {
        border-top: 1px solid #e7e7eb;
        margin-top: 2.5rem;
    }

    .user_guideline .guide_box .content_box .guideline_total .right_part .guidelines .monitored_ul {
        list-style-type: none;
    }

    .user_guideline .manual_download_btn {
        font-size: 1.75rem !important;
    }
</style>