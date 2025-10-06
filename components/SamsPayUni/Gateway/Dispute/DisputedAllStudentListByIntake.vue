<template>
    <div>
        <div class="card bg-light-gray" v-show="flag.show_filter">
            <div class="card-body">
                <div class="row">
                    <div class="col">
                        <h5>Search Filter</h5>
                    </div>
                </div>
                <div class="form-row mt-1">
                    <div class="col-md-3">
                        <treeselect v-model="search.course_level_id" :options="courseLevelList" id="course_level_id"
                            placeholder="Select Course Level" autocomplete="off" />
                    </div>
                    <div class="col-md-3">
                        <treeselect v-model="search.country_id" :options="countryList" id="country_id"
                            placeholder="Select Country" autocomplete="off" />
                    </div>
                    <div class="col-md-3">
                        <input type="text" v-model="search.uni_ref_no" class="form-control" id="uni_ref_no"
                            placeholder="Student ID">
                    </div>
                    <div class="col-md-3">
                        <input type="text" v-model="search.ucas_id" class="form-control" id="ucas_id"
                            placeholder="UCAS ID">
                    </div>

                    <!-- <div class="col-md-3">
                        <div class="form-row">
                            <div class="col-6 form-group">
                                <treeselect v-model="search.intake_month" :options="monthList" placeholder="Select Month" id="intake_month" autocomplete="off"/>
                            </div>
                            <div class="col-6 form-group">
                                <treeselect v-model="search.intake_year" :options="yearList" placeholder="Select Year" id="intake_year" autocomplete="off"/>
                            </div>
                        </div>
                    </div> -->
                </div>
                <div class="form-row mt-1">
                    <div class="col-md-3">
                        <input type="text" v-model="search.agent_code" class="form-control" id="agent_code"
                            placeholder="Banner Code">
                    </div>
                    <div class="col-md-2">
                        <input type="text" v-model="search.name" class="form-control" id="name"
                            placeholder="First name">
                    </div>
                    <div class="col-md-2">
                        <input type="text" v-model="search.last_name" class="form-control" id="last_name"
                            placeholder="Last name">
                    </div>

                    <div class="col text-right">
                        <button class="btn btn-primary mr-50" @click="searchData()"><i data-feather='search'></i>
                            Search</button>
                        <button class="btn btn-outline-danger" @click="ClearSearchData()"><i data-feather='x'></i>
                            Clear</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="card student-list-card">
            <div class="card-body p-0">
                <div class="row p-2">
                    <div class="col-md-6">
                        <h3>Dispute Unresolved Student List</h3>
                        <span v-html="cn(intakeItem, 'name', 'Loading...')"></span>
                    </div>
                    <div class="col-md-6 text-right">
                        <button type="button" @click="toggle_filter()"
                            class="btn btn-secondary waves-effect waves-float waves-light mr-1"><i
                                data-feather='filter'></i></button>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="table" style="width:100%;">
                        <thead>
                            <tr>
                                <!-- <th width="2%">#</th> -->
                                <th class="px-1 text-center" width="10%">Student/Ucas ID</th>
                                <th class="px-1" width="20%">Student Details</th>
                                <th class="px-1" width="20%">Agent Details</th>
                                <th class="px-1" width="15%">COURSE Details</th>
                                <!-- <th width="10%" class="text-right px-1">Fees/ Commissionable amount</th>   -->
                                <!-- <th style="width:10%;" class="text-center px-1">Start Date</th> -->
                                <th style="width:10%;" class="text-center px-1">Intake</th>
                                <th style="width:10%;" class="text-center px-1">IR.Status</th>
                                <th style="width:2%;" class="text-center px-1">Communication</th>
                                <th style="width:10%;" class="text-center px-1">Actions</th>
                            </tr>
                        </thead>
                        <tbody v-if="listData && listData.length > 0">
                            <template v-for="(student_item, index) in listData">
                                <!-- <tr :key="student_item.uni_ref_no">
                                    <td :rowspan="studentList.length">
                                        <small class="badge badge-pill badge-light-primary" v-html="student_item.uni_ref_no"></small>
                                    </td>
                                </tr> -->
                                <template>
                                    <tr v-for="(item, index2) in student_item.children" :key="item.id"
                                        :class="index % 2 ? 'bg-light-primary' : ''">
                                        <td v-if="index2 == 0" :rowspan="student_item.children.length"
                                            class="border text-center">

                                            <span v-if="student_item.uni_ref_no" style="font-size: 100%"
                                                class="badge badge-pill badge-light-primary font-size-10 cursor-pointer"
                                                v-tooltip="'Student ID'">
                                                <strong v-html="student_item.uni_ref_no"></strong>
                                            </span>
                                            <span v-if="student_item.ucas_id" style="font-size: 100%"
                                                class="badge badge-pill badge-light-secondary font-size-10 cursor-pointer"
                                                v-tooltip="'Ucas ID'">
                                                <strong v-html="student_item.ucas_id"></strong>
                                            </span>


                                        </td>
                                        <td class="px-1" :key="'item1' + index2">
                                            <div @click="editData(item.student)"
                                                class="d-flex justify-content-left align-items-center cursor-pointer">

                                                <div class="avatar-wrapper"
                                                    v-if="(item.student && item.student.country)">
                                                    <div class="avatar mr-1" v-tooltip="item.student.country.name">
                                                        <img :src="item.student.country.flag_url" alt="Avatar"
                                                            height="32" width="32">
                                                    </div>
                                                </div>
                                                <div class="d-flex flex-column">
                                                    <div class="text-dark">
                                                        <span class="font-weight-bold" style="font-size: 12px"
                                                            v-html="item.student.first_name + ' ' + item.student.last_name"></span>
                                                        <span><i v-if="item.student.has_duplicate_enroll"
                                                                @click="open_duplicate_enrolls_modal(item.student)"
                                                                class="fa fa-plus text-warning ml-25"
                                                                style="font-size: 12px; cursor: pointer;"
                                                                v-tooltip="'Duplicate records: Manual linking required'"></i></span>
                                                                <i style="font-size: 10px;" v-if="item.exist_in_enrollment" class="fa-solid fa-circle-check text-primary ml-50" v-tooltip="'Tagged in enrolment report'"></i>
                                                    </div>
                                                    <small>
                                                        <small v-on:click="gotoAgentWiseStudentListPage(item.student)"
                                                            class="badge badge-light-success"
                                                            v-html="cn(item, 'student.list_info.list_code', 'N/A')"></small>
                                                    </small>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="px-1" :key="'item2' + index2">
                                            <div class="d-flex justify-content-left align-items-center cursor-pointer">
                                                <div class="avatar-wrapper"
                                                    v-if="(item.student && item.student.agent_company && item.student.agent_company.country)">
                                                    <div class="avatar  mr-1"
                                                        v-tooltip="item.student.agent_company.country.name">
                                                        <img :src="item.student.agent_company.country.flag_url"
                                                            alt="Avatar" height="32" width="32">
                                                    </div>
                                                </div>
                                                <div class="d-flex flex-column">
                                                    <div class="text-dark"
                                                        v-if="(item.student && item.student.agent_company)">
                                                        <span class="font-weight-bold" style="font-size: 12px"
                                                            v-html="item.student.agent_company.name"></span>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <small @click="gotoAgentProfilePage(item.student)"
                                                            class="text-truncate align-middle cursor-pointer">
                                                            <small class="badge badge-pill badge-light-primary"
                                                                v-html="item.student.agent_company.agent_code"
                                                                v-tooltip="'Banner Code'"></small>
                                                        </small>
                                                        <div class="avatar-wrapper ml-25"
                                                            v-if="item.student.agent_company && item.student.agent_company.assigned_account_manager">
                                                            <div class="avatar bg-light-info mr-50">
                                                                <small class="avatar-content avater_size_25"
                                                                    v-html="avatarText(item.student.agent_company.assigned_account_manager.name)"
                                                                    v-tooltip="'Account Manager: ' + item.student.agent_company.assigned_account_manager.name"></small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td class="px-1" :key="'item3' + index2">
                                            <span v-if="item.student.programme"
                                                class="align-middle cursor-pointer d-block" style="font-size: 13px">
                                                <span v-tooltip="item.student.programme.name"
                                                    v-html="limit_str(item.student.programme.name, 30)"></span>
                                            </span>

                                            <small class="emp_post text-muted"
                                                v-html="cn(item.student, 'course_level_data.name', '-')"></small>
                                        </td>
                                        <td class="text-center" :key="'item6' + index2">
                                            <small class="badge badge-light-secondary" v-if="item.student.intake"
                                                v-html="item.student.intake.name"></small>
                                        </td>
                                        <td class="text-center" :key="'item5' + index2">
                                            <span v-if="item.student.related_io_status"
                                                v-html="item.student.related_io_status.name"
                                                :class="'badge badge-light-' + item.student.related_io_status.parsed_data.color"></span>
                                        </td>

                                        <td class="text-center" :key="'item7' + index2">

                                            <div class="position-relative d-inline-block  mr-1"
                                                v-if="item.student.as_requirements">
                                                <i class="fa fa-list-ul hand" v-tooltip="'Requirements for Agent'"
                                                    aria-hidden="true"
                                                    v-on:click="open_stu_requirements(item.student, student_item.children)"></i>
                                                <span v-show="item.student.as_requirements"
                                                    class="badge badge-pill badge-light-success badge-up text-success"
                                                    v-html="item.student.as_requirements"></span>
                                            </div>

                                            <div class="position-relative d-inline-block"
                                                v-if="item.student.communication_count">
                                                <i class="fa fa-comment-o hand mx-25"
                                                    v-tooltip="'Communicate with the agent about the student'"
                                                    aria-hidden="true"
                                                    v-on:click="open_list_req_with_student(item.student)"></i>
                                                <span v-show="item.student.communication_count"
                                                    class="badge badge-pill badge-light-success badge-up text-success"
                                                    v-html="item.student.communication_count"></span>
                                            </div>

                                        </td>

                                        <td class="text-right" :key="'item8' + index2">
                                            <div class="d-flex flex-row-reverse mr-2">
                                                <b-dropdown size="sm" variant="link" class="text-dark"
                                                    toggle-class="text-decoration-none" no-caret>
                                                    <template #button-content>
                                                        <span><i class="fa fa-ellipsis-v text-dark"
                                                                aria-hidden="true"></i></span>
                                                    </template>
                                                    <b-dropdown-item href="javascript:void(0)"
                                                        @click="open_stu_requirements(item.student, student_item.children)">
                                                        <i v-tooltip="'Requirements for Agent'"
                                                            class="fa fa-list-ul mr-50"></i> Requirements
                                                    </b-dropdown-item>
                                                    <b-dropdown-item href="javascript:void(0)"
                                                        @click="open_list_req_with_student(item.student)">
                                                        <i v-tooltip="'Communicate with the agent about the student'"
                                                            class="fa fa-comment-o mr-50"></i> Communication
                                                    </b-dropdown-item>
                                                    <b-dropdown-item href="javascript:void(0)"
                                                        v-if="!item.dispute_resolved_at"
                                                        @click="disputeResolveOptionModal(item.student, student_item.children, item.uni_ref_no, item.ucas_id)">
                                                        <i class="fa fa-superpowers text-primary mr-50"
                                                            v-tooltip="'Agent Profile'"></i> Resolve
                                                    </b-dropdown-item>
                                                    <b-dropdown-item href="javascript:void(0)"
                                                        v-on:click="open_agent_student_activity_log(item)">
                                                        <i class="fa fa-clock-o cursor-pointer mr-50"
                                                            v-tooltip="'Activity Log'"></i> Activity Log
                                                    </b-dropdown-item>
                                                </b-dropdown>

                                                <div class="d-flex align-items-center" v-if="item.dispute_status">
                                                    <div v-if="item.dispute_status">
                                                        <span
                                                            :class="'badge badge-light-' + item.dispute_status.parsed_data.color"
                                                            v-html="item.dispute_status.name"></span><br>
                                                        <div v-if="item.resolved_by"
                                                            class="d-flex justify-content-left align-items-center mt-25">
                                                            <div class="avatar-wrapper">
                                                                <div class="avatar bg-light-primary mr-50">
                                                                    <small class="avatar-content avater_size_25"
                                                                        v-html="avatarText(item.resolved_by.name)"
                                                                        v-tooltip="item.resolved_by.name"></small>
                                                                </div>
                                                            </div>
                                                            <small class="text-truncate" v-if="item.dispute_resolved_at"
                                                                v-html="dDate(item.dispute_resolved_at)"></small>
                                                            <i class="fa fa-info-circle ml-1 text-info hand"
                                                                v-tooltip="'Click to view remarks'"
                                                                @click="showDisputeRemarksModal(item)"
                                                                v-if="item.student.agent_remarks"></i>
                                                        </div>
                                                    </div>
                                                    <!-- <div v-else class="d-flex align-items-center">
                                                        <span class="badge badge-light-danger">Rejected</span>
                                                        <i class="fa fa-info-circle ml-1 text-info hand" v-tooltip="'Click to view remarks'" @click="showDisputeRemarksModal(item, student_item)" v-if="item.agent_remarks"></i>
                                                    </div> -->
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                </template>
                            </template>
                        </tbody>
                        <tbody v-else>
                            <tr>
                                <th colspan="9" class="text-center">
                                    <span v-if="studentList === null">Processing...</span>
                                    <span v-else>
                                        <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                                        Found no student data.
                                    </span>
                                </th>
                            </tr>
                        </tbody>
                    </table>

                    <!-- <b-pagination
                        class="mt-1 mr-1"
                        align="right"
                        v-model="pagination.currentPage"
                        pills
                        :per-page="pagination.perPage"
                        :total-rows="pagination.totalRows"
                        @input="searchData"
                        >
                    </b-pagination> -->
                </div>
            </div>
        </div>

        <b-modal ref="dispute_remarks_modal" class="text-center" v-if="studentDisputeModalObj">
            <template #modal-title>
                <span class="text-uclan">Dispute Resolution Summary - <span
                        v-if="studentDisputeModalObj.uni_ref_no">Student ID: {{ studentDisputeModalObj.uni_ref_no
                        }}</span> <span v-if="studentDisputeModalObj.ucas_id">UCAS ID: {{
                            studentDisputeModalObj.ucas_id
                        }}</span> </span>
            </template>
            <div>
                <p class="text-right">Resolve at <span
                        v-html="dDate(studentDisputeModalObj.dispute_resolved_at)"></span> by
                    <span v-if="studentDisputeModalObj.resolved_by"
                        v-html="studentDisputeModalObj.resolved_by.name"></span>
                </p>
                <p class="text-justify"
                    v-if="studentDisputeModalObj.student && studentDisputeModalObj.student.agent_remarks && studentDisputeModalObj.student.agent_remarks.remarks"
                    v-html="studentDisputeModalObj.student.agent_remarks.remarks"></p>
                <p class="text-center" v-else>
                    <span class="text-warning">Remarks Empty</span>
                </p>
            </div>

            <template #modal-footer>
                <button type="button" class="btn btn-danger waves-effect waves-float waves-light"
                    v-on:click="$refs.dispute_remarks_modal.hide()">Close</button>
            </template>
        </b-modal>

        <b-modal ref="dispute_resolve_option_modal" size="lg" class="text-center">
            <template #modal-title>
                <span class="text-uclan">Dispute Resolve - <span v-if="disputeItemList.uni_ref_no">Student ID: {{
                    disputeItemList.uni_ref_no
                        }}</span> <span v-if="disputeItemList.ucas_id">UCAS ID: {{
                            disputeItemList.ucas_id
                        }}</span></span>
            </template>

            <div class="row">
                <div class="col-12">
                    <b-form-group label="Select Commission Type" class="font-weight-bold">
                        <b-form-radio-group id="commission_type" v-model="form.dispute.dr_commission_type"
                            :options="comissionTypeList" class="demo-inline-spacing">
                        </b-form-radio-group>
                    </b-form-group>
                </div>
            </div>

            <div class="row mt-2 mb-2">
                <div class="col-12" v-if="form.dispute.dr_commission_type == 'no_commission'">
                    <button class="btn btn-success" @click="disputeResolved()">Dispute Resolve Without
                        Commission</button>
                </div>
                <div class="col-12" v-else-if="form.dispute.dr_commission_type == 'partial_commission'">
                    <!-- <h5>Partial commission</h5> -->
                    <div class="row mb-1 justify-content-center" v-if="listData && listData.length > 0">
                        <div class="col-md-12">
                            <table class="table table-bordered commission-table">
                                <thead>
                                    <tr>
                                        <th class="text-center">Sudent</th>
                                        <th class="text-center">Total Fees</th>
                                        <th class="text-center">Net Fees</th>
                                        <th class="text-center">Base Fees</th>
                                    </tr>
                                </thead>
                                <tbody v-for="(student_item, index) in listData">
                                    <tr v-for="(item, index2) in filter_disputed_comm_list(student_item)">
                                        <td>
                                            {{ item.student.first_name }}
                                            {{ item.student.last_name }}
                                        </td>
                                        <td> <small class="text-truncate align-middle float-right"
                                                v-html="'£ ' + float2(cn(item, 'student.total_fee', 0.00))"></small>
                                        </td>
                                        <td> <small class="text-truncate align-middle float-right"
                                                v-html="'£ ' + float2(cn(item, 'student.net_fee', 0.00))"></small></td>
                                        <td> <small class="text-truncate align-middle float-right"
                                                v-html="'£ ' + float2(cn(item, 'student.base_fee', 0.00))"></small></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="row mb-2 justify-content-center">
                        <div class="col-md-3 text-right">
                            <p class="mt-50 mb-0">Tuition Fees</p>
                        </div>
                        <div class="col-md-3">
                            <div class="input-group">
                                <input type="text" v-model="disputeItemList.item.commission"
                                    class="form-control text-right" id="uni_ref_no"
                                    placeholder="Commission Percentage" />
                                <div class="input-group-append">
                                    <span class="input-group-text">£</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Agent Company</th>
                                <th>Commission<br>In Percentage (%)</th>
                                <th>Commission<br>In Amount (£)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in disputeItemList.group_students" :key="index">
                                <td><span v-html="item.student.agent_company ? item.student.agent_company.name : ''"></span>
                                </td>
                                <!-- <td><input type="text" v-model="item.student.commission_percentage" class="form-control text-right" id="uni_ref_no" placeholder="Commission Percentage"></td>
                                <td><input type="text" v-model="item.student.commission" readonly class="form-control text-right" id="uni_ref_no" placeholder="Commission Percentage"></td> -->
                                <td>
                                    <div class="input-group">
                                        <input type="text" v-model="item.student.dr_commission_percentage"
                                            @keyup="drCommissionPercentageUpdate(item.student)" id=""
                                            class="form-control text-right" placeholder="Commission Percentage">
                                        <div class="input-group-append">
                                            <span class="input-group-text">%</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <input type="text" v-model="item.student.dr_commission_amount" readonly
                                        class="form-control text-right" placeholder="Commission Percentage">
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <button class="btn btn-success" @click="disputeResolved()">Dispute Resolve with Partial
                        Commission</button>
                </div>
                <div class="col-12" v-else-if="form.dispute.dr_commission_type == 'custom_commission'">
                    <!-- <h5>Partial commission</h5> -->
                    <div class="row mb-1 justify-content-center" v-if="listData && listData.length > 0">
                        <div class="col-md-12">
                            <table class="table table-bordered commission-table">
                                <thead>
                                    <tr>
                                        <th class="text-center">Sudent</th>
                                        <th class="text-center">Total Fees</th>
                                        <th class="text-center">Net Fees</th>
                                        <th class="text-center">Base Fees</th>
                                    </tr>
                                </thead>
                                <tbody v-for="(student_item, index) in listData">
                                    <tr v-for="(item, index2) in filter_disputed_comm_list(student_item)">
                                        <td>
                                            {{ item.student.first_name }}
                                            {{ item.student.last_name }}
                                        </td>
                                        <td> <small class="text-truncate align-middle float-right"
                                                v-html="'£ ' + float2(cn(item, 'student.total_fee', 0.00))"></small>
                                        </td>
                                        <td> <small class="text-truncate align-middle float-right"
                                                v-html="'£ ' + float2(cn(item, 'student.net_fee', 0.00))"></small></td>
                                        <td> <small class="text-truncate align-middle float-right"
                                                v-html="'£ ' + float2(cn(item, 'student.base_fee', 0.00))"></small></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="row mb-2 justify-content-center">
                        <div class="col-md-2 text-right">
                            <p class="mt-50 mb-0">Tuition Fees</p>
                        </div>
                        <div class="col-md-4">
                            <div class="input-group">
                                <input type="number" v-model="disputeItemList.item.commission"
                                    class="form-control text-right" id="uni_ref_no" placeholder="0" />
                                <div class="input-group-append">
                                    <span class="input-group-text">£</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Agent Company</th>
                                <th v-if="customCommissionAmount == 'percent'">Commission Percentage (%)</th>
                                <th>Commission Amount (£) </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in disputeItemList.group_students" :key="index">
                                <td width="50%">
                                    <div class="row">
                                        <div class="col-md-8">
                                            <span
                                                v-html="item.student.agent_company ? item.student.agent_company.name : ''"></span>

                                        </div>
                                        <div class="col-md-4">
                                            <b-form-checkbox switch v-model="item.useAmount" @change="
                                                item.student.dr_commission_percentage = 0;
                                            item.student.dr_commission_amount = 0;
                                            ">
                                                Amount
                                            </b-form-checkbox>
                                        </div>
                                    </div>
                                </td>
                                <td width="15%">
                                    <div v-if="!item.useAmount" class="input-group pr-1">
                                        <input type="number" v-model="item.student.dr_commission_percentage"
                                            @keyup="crCommissionPercentageUpdate(item.student)" id=""
                                            class="form-control text-right" placeholder="0">
                                        <div class="input-group-append">
                                            <span class="input-group-text">%</span>
                                        </div>
                                    </div>
                                </td>
                                <td width="20%">
                                    <input type="number" v-model="item.student.dr_commission_amount"
                                        class="form-control text-right" placeholder="Commission Amount"
                                        :readonly="!item.useAmount">
                                </td>
                            </tr>
                        </tbody>    
                    </table>
                    <button class="btn btn-success" @click="disputeResolved()">Dispute Resolve with Custom
                        Commission</button>
                </div>
                <div class="col-12" v-else-if="form.dispute.dr_commission_type == 'full_commission'">
                    <h5>Select Winner Agent</h5>
                    <treeselect v-model="form.dispute.winner_agent_id" :options="disputeAgentTreeSelectList"
                        id="agent_id" placeholder="Select Agent" autocomplete="off" />
                    <button v-if="form.dispute.winner_agent_id" @click="fullCommissionDisputeResolved()"
                        class="btn btn-success mt-2">Dispute Resolve with Full Commission</button>
                </div>
            </div>

            <template #modal-footer>
                <button type="button" class="btn btn-danger waves-effect waves-float waves-light"
                    v-on:click="$refs.dispute_resolve_option_modal.hide()">Close</button>
            </template>
        </b-modal>
        <b-modal ref="duplicate_enrolls_modal" size="lg" hide-footer>
            <template #modal-title>
                <span class="text-primary">Duplicate Enrolls for {{ student_name }}</span>
            </template>

            <div class="row">
                <div class="col-12">
                    <!-- <agent-remarks v-if="agentId" :agent_company_id="agentId" ref="agent_remarks_component"/> -->
                    <duplicate-enrolls :as_id="as_id" />
                </div>
            </div>
        </b-modal>

        <student-list-request ref="student_list_request" @updateListData="getListData()" />
        <student-requirements ref="stu_reqs" @updateListData="getListData()" />
        <activity-log :log_data="agentStudentActivitylog" ref="agent_student_activity_log_modal"></activity-log>

    </div>
</template>

<script>
import feather from 'feather-icons';
import { BModal, BFormGroup, BFormRadioGroup, BDropdown, BDropdownItem, BFormCheckbox } from 'bootstrap-vue-next';

import Treeselect from '@riophae/vue-treeselect';
// import flatPickr from 'vue-flatpickr-component';
// import { EditIcon, MinusSquareIcon } from 'vue-feather-icons';
import swal from 'bootstrap-sweetalert';
import Swal from 'sweetalert2'
import Hashids from 'hashids';
import moment from 'moment';
import StudentListRequest from '../../Partials/StudentListRequest.vue';
import StudentRequirements from '../../Partials/StudentRequirements.vue';
import ActivityLog from '../../Partials/ActivityLog.vue';
// import DuplicateEnrolls from "../../Partials/DuplicateEnrollList.vue";

export default {
    name: 'DisputedAllStudentListByIntake',
    metaInfo: {
        titleTemplate: ' %s | Disputed All Student List By Intake'
    },
    props: ['intakeItem'],
    components: {
        StudentListRequest,
        StudentRequirements,
        BFormCheckbox,
        // BPagination,
        // BFormCheckbox,
        // BCard, BRow, BCol,
        BDropdown, BDropdownItem,
        Treeselect,
        BModal,
        BFormGroup, BFormRadioGroup,
        ActivityLog,
        // DuplicateEnrolls
        // flatPickr,
        // MoreVerticalIcon
        // EditIcon,
        // MinusSquareIcon
    },
    data: () => {
        return {
            reqType: 'as_list_req_dispute',
            studentList: null,
            as_id: null,
            student_name: '',
            listData: [],
            regionList: [],
            regionCountryList: [],
            statusTreeSlectList: [],
            statusList: [],
            countryList: [],
            student_io_statuses: [],
            agentAcceptStatusList: [],
            inDeadline: true,
            disabled: false,
            studentDisputeModalObj: {
                uni_ref_no: '',
                agent_remarks: {},
                student_item: {},
            },
            // intakeItem: {},
            studentListItem: {},
            flag: {
                show_agent_form: false,
                show_filter: false,
                show_modal_form: false
            },
            form: {
                send_invitation: {
                    checked_all: false,
                    agent_ids: []
                },
                agent_status_update: {
                    agent_id: '',
                    new_status: ''
                },
                dispute: {
                    dr_commission_type: '',
                    winner_agent_id: null,
                }
            },
            search: {
                course_level_id: null,
                country_id: null,
                uni_ref_no: '',
                ucas_id: '',
                name: '',
                last_name: '',
                agent_code: '',
                start_date: '',
                intake_month: null,
                intake_year: null,
                submission_status_id: null,
                intake_id: null,
                list_id: null,
            },
            list: {
                agent_statuses: [{
                    id: 'inactive',
                    label: 'Inactive',
                    btn_color: 'outline-danger',
                    text_color: 'text-danger'
                }, {
                    id: 'pending',
                    label: 'Pending',
                    btn_color: 'outline-warning',
                    text_color: 'text-warning'
                }, {
                    id: 'approved',
                    label: 'Approved',
                    btn_color: 'outline-success',
                    text_color: 'text-success'
                }]
            },
            editItem: {},
            configs: {
                flatpickr: {
                    dateFormat: 'd M Y',
                    maxDate: new Date()
                },
                flatpickr2: {
                    dateFormat: 'd M Y',
                    mode: "range"
                }
            },
            agentStudentActivitylog: [],
            courseLevelList: [],
            courseTitleList: [],
            intakeList: [],
            monthList: [],
            yearList: [],
            info: {
                download_url: '#',
            },
            disputeItemList: {
                item: '',
                group_students: [],
                uni_ref_no: '',
                ucas_id: '',

            },
            comissionTypeList: [
                {
                    value: 'no_commission',
                    text: 'No Commission',
                },
                // {
                //     value: 'partial_commission',
                //     text: 'Partial Commission',
                // },
                {
                    value: 'full_commission',
                    text: 'Full Commission',
                },
                {
                    value: 'custom_commission',
                    text: 'Custom Commission',
                },
            ],
            comissionAmount: [
                {
                    value: 'amount',
                    text: 'Amount',
                },
                {
                    value: 'percent',
                    text: 'Percent',
                }

            ],
            customCommissionAmount: 'percent'
        };
    },
    methods: {
        drCommissionPercentageUpdate: function (student) {

            student.dr_commission_amount = this.nf((parseFloat(this.disputeItemList.item.commission) * parseFloat(student.dr_commission_percentage)) / 100);

            return;

            const rest_dr_commission_percentage = 100 - student.dr_commission_percentage;

            const rest_pert_agent_commission_percentage = rest_dr_commission_percentage / (this.disputeItemList.group_students.length - 1);

            this.disputeItemList.group_students.map(data => {
                if (data.student.id != student.id) {
                    data.student.dr_commission_percentage = rest_pert_agent_commission_percentage;

                    data.student.dr_commission_amount = this.nf((parseFloat(this.disputeItemList.item.commission) * parseFloat(rest_pert_agent_commission_percentage)) / 100);

                }
            });

        },
        crCommissionPercentageUpdate: function (student) {

            student.dr_commission_amount = this.nf((parseFloat(this.disputeItemList.item.commission || 0) * parseFloat(student.dr_commission_percentage || 0)) / 100);

            let total_commission_amount = 0
            let total_commission_percentage = 0

            this.disputeItemList.group_students.forEach(data => {
                total_commission_amount += parseFloat(data.student.dr_commission_amount);
                total_commission_percentage += parseFloat(data.student.dr_commission_percentage);
            });
            if (total_commission_amount > this.disputeItemList.item.commission || total_commission_percentage > 100) {
                student.dr_commission_amount = '';
                student.dr_commission_percentage = '';
            }
        },
        crCommissionAmountUpdate: function (student) {
            student.dr_commission_percentage = this.nf((parseFloat(student.dr_commission_amount) / parseFloat(this.disputeItemList.item.commission)) * 100);

            let total_commission_amount = 0
            let total_commission_percentage = 0

            this.disputeItemList.group_students.forEach(data => {
                total_commission_amount += parseFloat(data.student.dr_commission_amount);
                total_commission_percentage += parseFloat(data.student.dr_commission_percentage);
            });
            if (total_commission_amount > this.disputeItemList.item.commission || total_commission_percentage > 100) {
                student.dr_commission_amount = '';
                student.dr_commission_percentage = '';
            }
        },
        customCommissionChange: function () {
            this.disputeItemList.item.commission = '';
            this.disputeItemList.group_students.forEach(data => {
                data.student.dr_commission_amount = '';
                data.student.dr_commission_percentage = '';
            });
        },
        gotoAgentWiseStudentListPage: function (item) {
            if (this.permission_check('agent_wise_students')) {
                if (item.list_info) {

                    let routeData = this.$router.resolve({
                        name: 'AgentWiseStudentList', params: {
                            id: this.hash_id(item.list_info.id),
                            intake_id: this.hash_id(item.list_info.intake_id),
                            // active_tab: 'one',
                        }
                    })

                    window.open(routeData.href, '_blank');
                }
            }
        },
        showDisputeRemarksModal: function (item) {
            this.studentDisputeModalObj = item
            // this.studentDisputeModalObj.student_item = student_item
            // this.studentDisputeModalObj.agent_remarks = item.agent_remarks
            // this.studentDisputeModalObj.uni_ref_no = item.uni_ref_no
            this.$refs.dispute_remarks_modal.show()
        },
        open_agent_student_activity_log: async function (item) {
            var ref = this;
            var jq = ref.jq();
            this.agentStudentActivitylog = []
            this.$refs.agent_student_activity_log_modal.show_modal()

            try {
                const params = Object.assign({ id: item.id })
                var res = await jq.get(ref.url('api/v1/university/ajax/get_student_activity_log_by_model_id'), params);
                if (res.data.data.length) {
                    this.agentStudentActivitylog = res.data.data
                } else {
                    this.agentStudentActivitylog = null
                }

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        gotoAgentProfilePage: function (item) {
            if (item.agent_company) {
                // this.$router.push({ name: 'AgentProfile', params: { id: this.hash_id(item.agent_company.id) } })
                let routeData = this.$router.resolve({ name: 'AgentProfile', params: { id: this.hash_id(item.agent_company.id) } });
                window.open(routeData.href, '_blank');
            }
        },
        open_list_req_with_student: function (agent_student) {
            this.$refs.student_list_request.open_list_req_with_student(agent_student);
        },
        open_stu_requirements: function (agent_student, students_row) {
            // console.log('students_row', students_row);
            this.$refs.stu_reqs.open_stu_reqs(agent_student, students_row);
        },
        rowSpanMerge: function (item) {
            let rowCount = 1
            if (item.uni_ref_no == item.uni_ref_no) {
                rowCount++
            }
            // console.log('rowCount', rowCount)
            return rowCount
        },
        rowSpanMergeTrue: function (item) {
            let dataId = null
            if (item.uni_ref_no == item.uni_ref_no) {
                dataId = item.id
            }
            return dataId
        },
        getRowSpanUniRef: function (item) {
            let uni_ref_no = ''
            if (item.uni_ref_no == item.uni_ref_no) {
                uni_ref_no = item.uni_ref_no
            }
            // console.log('uni_ref_no', uni_ref_no)
            return uni_ref_no
        },
        toggleDetails: function (item) {
            return item.detailsShowing = !item.detailsShowing
        },
        getBackgroundColor: function (item) {

            if (item.finance_office_status != 60 && item.cl_status) {
                // return 'bg-light-warning'
                return ''
            } else {
                return ''
            }

        },
        agt_accept_status_color: function (row) {

            var ref = this;
            const status = ref.agentAcceptStatusList.find(item => {
                if (item.id == row.agent_accept_status) {
                    return item
                }
            });

            if (!status) {
                return 'secondary'
            } else {
                return status.color
            }

        },
        agt_accept_status_name: function (row) {

            var ref = this;
            const status = ref.agentAcceptStatusList.find(item => {
                if (item.id == row.agent_accept_status) {
                    return item
                }
            });
            // console.log('row', row)

            if (!status) {
                return '-'
            } else {
                return status.name
            }

        },
        disputeResolveOptionModal: function (item, group_students, uni_ref_no = null, ucas_id = null) {
            group_students.map(data => {
                data.dr_commission_percentage = 100 / group_students.length
                data.dr_commission_amount = this.nf((item.commission * data.dr_commission_percentage) / 100)
            })

            this.disputeItemList = {
                item, group_students, uni_ref_no, ucas_id
            }
            this.form.dispute = {
                dr_commission_type: ''
            }
            this.$refs.dispute_resolve_option_modal.show()
        },
        fullCommissionDisputeResolved: function () {

            let ref = this;

            let dispute_type = ref.form.dispute.dr_commission_type;

            if (dispute_type == 'no_commission') {
                dispute_type = 'No Commission';
            } else if (dispute_type == 'partial_commission') {
                dispute_type = 'Partial Commission';
            } else if (dispute_type == 'full_commission') {
                dispute_type = 'Full Commission';
            } else if (dispute_type == 'custom_commission') {
                dispute_type = 'Custom Commission';
            }

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            });

            let text = '';

            if (this.disputeItemList.item.uni_ref_no) {
                text = 'Do you want to resolve the dispute of Student ID: <b>' + this.disputeItemList.item.uni_ref_no + '</b> ' + dispute_type;
            } else if (this.disputeItemList.item.ucas_id) {
                text = 'Do you want to resolve the dispute of UCAS ID: <b>' + this.disputeItemList.item.ucas_id + '</b> ' + dispute_type;
            }


            swalWithBootstrapButtons.fire({
                title: 'Resolve Dispute Case?',
                // html: 'Do you want to resolve the dispute of Student ID: <b>' + this.disputeItemList.item.uni_ref_no + '</b> and tag to agent <br/><b>' + item.agent_company.name +' (' + item.agent_company.agent_code + ')</b>',
                html: text,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    this.$refs.dispute_resolve_option_modal.hide()
                    // this.disputeItemList = Object.assign({}, this.disputeItemList, this.form.dispute)
                    this.disputeResolvedConfirm(this.disputeItemList.item, this.disputeItemList.group_students, this.form.dispute.winner_agent_id)
                }
            })
        },
        disputeResolved: function () {

            let ref = this;

            let dispute_type = ref.form.dispute.dr_commission_type;

            if (dispute_type == 'no_commission') {
                dispute_type = 'No Commission';
            } else if (dispute_type == 'partial_commission') {
                dispute_type = 'Partial Commission';
            } else if (dispute_type == 'full_commission') {
                dispute_type = 'Full Commission';
            } else if (dispute_type == 'custom_commission') {
                dispute_type = 'Custom Commission';
            }


            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })
            let text = '';
            if (this.disputeItemList.item.uni_ref_no) {
                text = 'Do you want to resolve the dispute of Student ID: <b>' + this.disputeItemList.item.uni_ref_no + '</b> with ' + dispute_type;
            } else if (this.disputeItemList.item.ucas_id) {
                text = 'Do you want to resolve the dispute of UCAS ID: <b>' + this.disputeItemList.item.ucas_id + '</b> with ' + dispute_type;
            }
            swalWithBootstrapButtons.fire({
                title: 'Resolve Dispute Case?',
                // html: 'Do you want to resolve the dispute of Student ID: <b>' + this.disputeItemList.item.uni_ref_no + '</b> and tag to agent <br/><b>' + item.agent_company.name +' (' + item.agent_company.agent_code + ')</b>',
                html: text,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    this.$refs.dispute_resolve_option_modal.hide()
                    this.disputeResolvedConfirm(this.disputeItemList.item, this.disputeItemList.group_students)
                }
            })
        },
        disputeResolvedConfirm: function (item, group_students, winner_agent_id = null) {

            let ref = this;

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            });

            let html_input = '';

            let full_commission = false;

            if (ref.form.dispute.dr_commission_type == 'full_commission') {
                full_commission = true;
            }

            if (full_commission) {

                let level = '<b style="color: red">Please specify reason for accepted agent *</b>';
                let placeholder = 'Enter reason';
                html_input += '<div class="form-group"><label for="usr">' + level + ':</label><textarea id="swal_input" class="form-control" placeholder="' + placeholder + '"></textarea></div>';

                level = '<b style="color: red">Please specify reason for rejected agents *</b>';
                placeholder = 'Enter reason';
                html_input += '<div class="form-group"><label for="usr">' + level + ':</label><textarea id="swal_input_rejected_reason" class="form-control" placeholder="' + placeholder + '"></textarea></div>';

            } else {

                let level = '<b style="color: red">Please specify reason *</b>';
                let placeholder = 'Enter reason';
                html_input += '<div class="form-group"><label for="usr">' + level + ':</label><textarea id="swal_input" class="form-control" placeholder="' + placeholder + '"></textarea></div>';

            }

            //let level = '<b style="color: red">Please specify reason *</b>';
            //let placeholder = 'Enter reason';
            //let html_input = '<div class="form-group"><label for="usr">'+ level +':</label><textarea id="swal_input" class="form-control" placeholder="'+placeholder+'"></textarea></div>';

            swalWithBootstrapButtons.fire({
                title: 'Please provide the resolution summary',
                html: html_input,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                preConfirm: () => {

                    //ref.alert('stuck');
                    //return false;

                    let accepted_reason = document.getElementById('swal_input').value;
                    let rejected_reason = null;

                    if (!accepted_reason) {
                        ref.alert('Please specify the reason for accepted agent', 'error');
                        return false;
                    }

                    if (full_commission) {

                        rejected_reason = document.getElementById('swal_input_rejected_reason').value

                        if (!rejected_reason) {
                            ref.alert('Please specify the reason for rejected agents', 'error');
                            return false;
                        }

                        return [
                            accepted_reason,
                            rejected_reason
                        ];

                    } else {

                        return [
                            accepted_reason
                        ];

                    }

                }
                // reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {

                    this.disputeResolvedConfirmFinal(item, group_students, result.value, winner_agent_id);

                }
            })
        },
        disputeResolvedConfirmFinal: async function (item, group_students, swal_input, winner_agent_id = null) {

            var ref = this;
            var jq = ref.jq();
            //console.log('group_students', group_students)

            try {
                ref.wait_me('.student-list-card');
                const params = Object.assign(
                    { commission_type: this.form.dispute.dr_commission_type },
                    item,
                    { group_students: group_students, swal_input: swal_input, winner_agent_id: winner_agent_id }
                )
                var res = await jq.post(ref.url('api/v1/uni/ajax/agent_student_agent_tagged_from_dispute_list_v3'), params);
                this.getListData();
                swal("Dispute Status Updated", res.msg, "success")

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.student-list-card', 'hide');
            }

        },
        ClearSearchData() {

            this.search = {
                course_level_id: null,
                country_id: null,
                uni_ref_no: '',
                name: '',
                last_name: '',
                agent_code: '',
                start_date: '',
                intake_month: null,
                intake_year: null,
                submission_status_id: null,
                intake_id: null,
                list_id: null,
            }
            if (this.$route.query.uni_ref_no) {
                this.$route.query.uni_ref_no = ''
            }
            if (this.$route.query.ucas_id) {
                this.$route.query.ucas_id = ''
            }
            this.getListData();
        },
        check_all_invitaion: function (check_all = false) {

            var ref = this;
            var invitation_from = ref.form.send_invitation;

            if (check_all) {

                if (invitation_from.checked_all) {
                    ref.studentList.forEach(row => {
                        invitation_from.agent_ids.push(row.id);
                    });
                } else invitation_from.agent_ids = [];

            } else {

                if (invitation_from.agent_ids.length == ref.studentList.length) {
                    invitation_from.checked_all = true;
                } else invitation_from.checked_all = false;
            }

        },
        async searchData() {
            this.getListData()
            this.gen_download_url();
        },
        gen_download_url: function () {
            var ref = this;
            var qstr = new URLSearchParams(this.search).toString()
            var hash_ids = new Hashids('sams_pay_export_hash_salt', 30);
            ref.info.download_url = ref.url('download/agent_students_export_excel/' + hash_ids.encode(ref.store_auth_user.institute_id) + '?' + qstr);
        },
        toggle_agent_form: function () {
            this.flag.show_agent_form = !this.flag.show_agent_form;
        },
        getIntakeById: async function () {
            var ref = this;
            var jq = ref.jq();

            if (this.search.intake_id != null) {
                try {
                    ref.wait_me('.student-list-card');
                    const params = Object.assign({}, this.search)
                    var res = await jq.get(ref.url('api/v1/uclan/ajax/get_intake_by_id'), params);
                    ref.intakeItem = res.data.intake

                } catch (err) {
                    // ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.student-list-card', 'hide');
                }
            } else {
                this.getListData()
            }
        },
        checkStudentListSubmitted: async function () {

            var ref = this;
            var jq = ref.jq();

            try {
                const params = Object.assign({}, this.search)
                var res = await jq.get(ref.url('api/v1/agent/ajax/check_student_list_submitted'), params);
                ref.studentListItem = res.data.data
            } catch (err) {
                // ref.alert(ref.err_msg(err), 'error');
            }
        },
        getListData: async function () {

            var ref = this;
            var jq = ref.jq();

            if (this.$route.params.uni_ref_no) {
                this.search.uni_ref_no = this.$route.params.uni_ref_no
            }
            if (this.$route.params.ucas_id) {
                this.search.ucas_id = this.$route.params.ucas_id
            }

            const query = this.$route.query
            this.search.intake_id = this.hash_id(query.intake_id, false)[0]
            this.search.list_id = this.hash_id(query.list_id, false)[0]

            if (query && query.uni_ref_no) {
                this.search.uni_ref_no = query.uni_ref_no
            }
            if (query && query.ucas_id) {
                this.search.ucas_id = query.ucas_id
            }

            try {
                ref.wait_me('.student-list-card');
                const params = Object.assign({}, this.search)
                var res = await jq.get(ref.url('api/v1/uni/ajax/get_disputed_agent_student_list_by_intake_v2'), params);
                this.studentList = res.data.studentList
                this.listData = res.data.studentList
                // this.studentList = res.data.studentList.data.map(item => {
                //     let submissionStatusData = {}
                //     let financialStatusData = {}
                //     if (item.submission_status) {
                //         submissionStatusData = Object.assign({}, item.submission_status, JSON.parse(item.submission_status.data))
                //     }
                //     if (item.finance_office_status_data) {
                //         financialStatusData = Object.assign({}, item.finance_office_status_data, JSON.parse(item.finance_office_status_data.data))
                //     }
                //     const extraData = { detailsShowing: false }
                //     return Object.assign({}, item, extraData, { submission_status: submissionStatusData, financial_office_status: financialStatusData })
                // });

                // console.log('this.studentList', this.studentList)
                // this.paginationData(res.data.studentList)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.student-list-card', 'hide');
            }
        },
        submitAllStudent: function () {
            // this.$refs.invitation_confirmation.show();
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                // title: 'Agent Student Submission',
                title: 'Student Submission To ' + this.intakeItem.name + ' List',
                html: "Do you want to submit the students to this list?",
                icon: 'info',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    this.submitAllStudentConfirm()
                }
            })
        },
        submitAllStudentConfirm: async function () {

            var ref = this;
            var jq = ref.jq();

            try {
                ref.wait_me('.student-list-card');
                const params = Object.assign({}, { intake_id: this.search.intake_id })
                var res = await jq.post(ref.url('api/v1/agent/ajax/submit_agent_all_student'), params);
                this.getListData()
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

            } catch (err) {
                // ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.student-list-card', 'hide');
            }
        },
        getRegionList: async function () {
            var ref = this;
            var jq = ref.jq();
            var res = await jq.get(ref.url('api/v1/university/ajax/get_region_dropdown_list'));
            this.regionList = res.data.regionList.map(item => {
                return {
                    id: item.id,
                    label: item.title
                }
            })
        },
        getRegionCountryList: async function () {
            var ref = this;
            var jq = ref.jq();
            var res = await jq.get(ref.url('api/v1/university/ajax/get_region_countries_list'));
            this.regionCountryList = res.data.regionCountryList
        },
        agent_status: function (row) {

            var ref = this;
            return ref.list.agent_statuses.find(each => {
                return each.id == row.status;
            });

        },
        update_agent_status: async function () {

            this.$refs.agent_status_confirmation.hide();

            var ref = this;
            var jq = this.jq();
            var url = ref.url('api/v1/university/ajax/update_agent_status');

            try {

                ref.wait_me('.student-list-card');
                var res = await jq.post(url, ref.form.agent_status_update);

                ref.form.agent_status_update.agent_id = '';
                ref.form.agent_status_update.new_status = '';
                ref.alert(res.msg);
                ref.getListData();

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error')
            } finally {
                ref.wait_me('.student-list-card', 'hide');
            }

        },
        send_single_mail: function (agent_id) {

            var ref = this;
            ref.form.send_invitation.checked_all = false;
            ref.form.send_invitation.agent_ids.push(agent_id);
            ref.invitation_confirmation();

        },
        getCountryList: function (regionId) {
            if (regionId) {
                const regionCountryList = this.regionCountryList.filter(item => item.region_id == regionId)
                const countryMappingData = regionCountryList.map(item => {
                    const countryObj = this.$store.state.site.countries.find(country => country.id == item.country_id)
                    const countryData = {
                        id: countryObj.id,
                        label: countryObj.name,
                    }
                    return Object.assign({}, countryData)
                })
                return countryMappingData
            }
        },
        toggle_filter: function () {
            this.flag.show_filter = !this.flag.show_filter;
        },
        getCourseLevelList: async function () {

            var ref = this;
            var jq = ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_university_course_level_list'));
                this.courseLevelList = res.data.list
                    .filter(item => item.course_level)
                    .map(item => {
                        return {
                            id: item.course_level.id,
                            label: item.course_level.name
                        }
                    });
                this.courseTitleList = res.data.list.map(item => {
                    return {
                        id: item.id,
                        label: item.name
                    }
                });
                // console.log('this.courseLevelList', res.data.list)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        toggle_modal_form: function () {
            this.flag.show_modal_form = !this.flag.show_modal_form;
        },
        editData: function (item) {
            this.editItem = JSON.parse(JSON.stringify(item))
            this.editItem.dob = moment(this.editItem.dob).format("DD MMM YYYY");
            this.flag.show_modal_form = !this.flag.show_modal_form;
        },
        deleteFromIntake: function (item) {
            this.editItem = item
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-danger ml-2'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Remove From Intake',
                html: "Are you sure do you want to add to intake?",
                icon: 'info',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    this.deleteFromConfirm(item)
                }
            })
        },
        deleteFromConfirm: async function (item) {

            var ref = this;
            var jq = ref.jq();

            try {
                var res = await jq.post(ref.url('api/v1/agent/ajax/delete_from_intake_agent_student'), item);
                this.getListData()
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        updateFormData: async function () {

            var ref = this;
            var jq = ref.jq();
            try {
                ref.wait_me('.wait_me_edit_form');
                var res = await jq.post(ref.url('api/v1/agent/ajax/update_agent_student_info'), ref.editItem);
                this.getListData()
                this.toggle_modal_form()
                // ref.alert(res.msg);
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_edit_form', 'hide');
            }
        },
        getStatusList: async function () {
            var ref = this;
            var jq = ref.jq();

            // agent statuses
            try {
                const params = { group_code: 'agent_accept_status' }
                var agent_accept_res = await jq.get(ref.url('api/v1/university/ajax/get_statuses_by_groups'), params);
                this.agentAcceptStatusList = agent_accept_res.data.statuses.map(item => {
                    return Object.assign({}, item, JSON.parse(item.data))
                })
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }

            try {
                const params = { group_code: 'student_international_office_statuses' }
                var io_status_res = await jq.get(ref.url('api/v1/university/ajax/get_statuses_by_groups'), params);
                this.student_io_statuses = io_status_res.data.statuses.map(item => {
                    return Object.assign({}, item, JSON.parse(item.data))
                })

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getIntakeList: async function () {
            var ref = this;
            var jq = ref.jq();

            try {
                var res = await jq.get(ref.url('api/v1/university/ajax/get_intake_list'));
                this.intakeList = res.data.list.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        getMonthYearData: async function () {

            var ref = this;
            var jq = ref.jq();
            var url = ref.url('api/v1/university/ajax/mulitiple_uni_agent_student_import_init_data');

            try {
                var res = await jq.get(url);
                this.monthList = res.data.months;
                this.yearList = res.data.years;

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        processQueryString: function () {
            const query = this.$route.query
            if (query && query.list_id) {
                this.search.list_id = this.hash_id(query.list_id, false)[0]
                this.getListData()
            }
            if (query && query.uni_ref_no) {
                this.search.uni_ref_no = query.uni_ref_no
                this.getListData()
            }

            if (query && query.action == 'requirement') {
                this.$refs.stu_reqs.open_stu_reqs(query);
            }
        },
        filter_disputed_comm_list: function (student_item) {

            let ref = this;
            let d_item = ref.disputeItemList;

            return student_item.children.filter(function (i) {

                if (d_item.uni_ref_no && ref.cn(i, 'student.uni_ref_no', null)) {
                    return i.student.uni_ref_no == d_item.uni_ref_no;
                } else if (d_item.ucas_id && ref.cn(i, 'student.ucas_id', null)) {
                    return i.student.ucas_id == d_item.ucas_id;
                }

            });

        },
        open_duplicate_enrolls_modal: function (item) {
            this.as_id = item.id;
            this.student_name = item.first_name + ' ' + item.last_name;
            this.$refs.duplicate_enrolls_modal.show();

        },
    },
    watch: {

        'disputeItemList.item.commission': function (commission) {
            if (commission) {
                console.log('commission', commission)
                this.disputeItemList.group_students.map(data => {
                    data.student.dr_commission_amount = ((commission * data.student.dr_commission_percentage) / 100).toFixed(2)
                    return Object.assign({}, data.student)
                })
            }
        }
    },
    computed: {
        store_countries: function () {

            return this.$store.state.site.countries

        },
        treeselect_countries: function () {
            return this.store_countries.map(each => {
                return {
                    id: each.id,
                    label: each.name
                }
            });
        },
        store_auth_user: function () {
            return this.cn(this.$store.state, 'site.auth_user', null);
        },
        disputeAgentTreeSelectList: function () {
            if (this.disputeItemList.group_students) {
                return this.disputeItemList.group_students.map(data => {
                    return {
                        id: data.student && data.student.agent_company && data.student.agent_company.id,
                        label: data.student && data.student.agent_company && data.student.agent_company.name,
                        useAmount: false
                    }
                })
            } else {
                return []
            }
        }
    },
    created: async function () {
        this.setup_urls();
        // this.search.uni_ref_no = this.$route.query.uni_ref_no

        const countries = await this.countries()
        this.countryList = countries.map(item => {
            return {
                id: item.id,
                label: item.name
            }
        })

        this.gen_download_url();
    },
    mounted: function () {
        // this.getIntakeById();
        this.getListData();
        this.getCourseLevelList()
        this.getIntakeList()
        this.getMonthYearData()
        feather.replace();
        this.processQueryString()
    }
}
</script>
<style type="text/css">
.badge.badge-light-blue {
    background-color: rgba(51, 51, 255, 0.12);
    color: #3333ff !important;
}

.badge.badge-light-declined {
    background-color: rgba(255, 51, 0, 0.12);
    color: #ff3300 !important;
}

.table th,
.table td {
    padding: 0.72rem 0rem;
    vertical-align: middle;
}

.btn-sm,
.btn-group-sm>.btn {
    padding: 0.486rem .7rem !important;
}

.avater_size_25 {
    width: 25px !important;
    height: 25px !important;
    font-size: 10px !important;
    font-weight: 700 !important;
}

.commission-table th,
.commission-table td {
    padding: 10px !important;
}
</style>
