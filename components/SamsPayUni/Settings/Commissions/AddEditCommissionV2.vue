<template>
<sidebar-form
  :show_sidebar="flag.comm_form"
  v-on:toggle-sidebar="toggle_comm_form()"
  title="Add Commission Type"
>

  <div class="mb-1">
    <h4 class="">
      <span class="align-middle">Add/Edit Commission Structure</span>
    </h4>
  </div>

  <section v-if="flag.show_copy_section" id="configuration-copy-section" class=" mb-1">

    <div class="form-row">
      <div class="col">
        <button class="btn btn-sm btn-outline-primary btn-block" v-on:click="create_from_scratch()">
          Create New Commission Structure
        </button>
      </div>
      <div class="col">
        <button class="btn btn-sm btn-outline-warning btn-block" v-on:click="form.copy_ucomm.copy_from_prev=!form.copy_ucomm.copy_from_prev">
          Copy From Previous Commission Structure
        </button>
      </div>
    </div>

    <section v-if="form.copy_ucomm.copy_from_prev">

      <div class="form-row mt-1">

        <div class="col">
          <label class="form-row">Intake Duration</label>
          <flat-pickr
            id="edit_end_date"
            v-model="form.copy_ucomm.intake_from"
            :config="configs.flatpickr"
            class="form-control form-control-sm"
            placeholder="From"
            @on-change="check_intake_duration_2"
          />
        </div>

        <div class="col">
          <!-- <label class="form-row">Intake Duration</label> -->
          <flat-pickr
            id="edit_end_date"
            v-model="form.copy_ucomm.intake_to"
            :config="configs.flatpickr"
            class="form-control form-control-sm mt-2"
            placeholder="To"
            ref="copy_comm_intke_to_date"
          />
        </div>

      </div>

      <div class="form-row mt-1">
        <div class="col-md-9">
          <label for="">Select Previous Configuration</label>
          <treeselect :options="treeselect_prev_comm_configs" placeholder="Select Previous Configuration" autocomplete="off" v-model="form.copy_ucomm.comm_config_id"/>
        </div>
        <div class="col">
          <button class="btn btn-primary btn-block mt-2" v-on:click="copy_prev_uni_config()">
            <i class="fa fa-clone" aria-hidden="true"></i>
            Copy
          </button>
        </div>
      </div>

    </section>

  </section>

  <section v-else id="comm-config-form-section">

    <div class="form-row mb-1">
      <div class="col-md-12">
        <label class="form-row"><h5>Commission Structure Title</h5></label>
        <input type="text" class="form-control form-control-sm" placeholder="Enter configuration title" v-model="form.ucomm.title"/>
      </div>
    </div>

    <div class="row mb-1">
      <div class="col-12">
        <label><h5>Intake Duration (To apply this commission structure within this intake duration)</h5></label>
      </div>
      <div class="col-6">

        <flat-pickr
          id="edit_end_date"
          v-model="form.ucomm.intake_from"
          :config="configs.flatpickr"
          class="form-control form-control-sm"
          placeholder="From"
          @on-change="check_intake_duration"
        />

      </div>
      <div class="col-6">
        <!-- <label class="form-row">Intake Duration</label> -->
        <flat-pickr
          id="edit_end_date"
          v-model="form.ucomm.intake_to"
          :config="configs.flatpickr"
          class="form-control form-control-sm"
          placeholder="To"
          ref="new_comm_intke_to_date"
        />
      </div>
    </div>

    <div class="mb-2">
      <!-- <label for="agent_selection">Select Agents</label> -->
      <h5>Select Agents</h5>
      <treeselect id="agent_selection" :options="args.agents" placeholder="Select agents" autocomplete="off" v-model="form.ucomm.agent_ids" multiple/>
    </div>



    <div class="rounded bg-light-orange p-1" v-if="form.ucomm.title">

      <h4>Select Territories</h4>

      <div class="form-row mb-2">
        <div class="col">
          <label for="">Include Territories</label>
          <treeselect :options="treeselect_territories" placeholder="Select Territories" autocomplete="off" multiple v-model="form.ucomm.include_tt_ids"/>
        </div>
        <div class="col">
          <label for="">Exclude Territories</label>
          <treeselect :options="treeselect_territories" placeholder="Select Territories" autocomplete="off" multiple v-model="form.ucomm.exclude_tt_ids"/>
        </div>
      </div>

      <hr class="my-1">

      <h4>Course Levels</h4>

      <div>
        <div class="custom-control custom-checkbox d-inline mr-1" v-for="level in list.levels">
            <input
              type="checkbox"
              class="custom-control-input"
              :id="'selected_course_level_'+level.id"
              :value="level.id"
              v-model="form.ucomm.selected_levels"
              v-on:change="sync_levels()"
            />
            <label class="custom-control-label" :for="'selected_course_level_'+level.id">{{ level.label }}</label>
        </div>
      </div>

      <div class="bg-light-danger rounded mt-1 p-1" v-for="lvl in form.ucomm.levels">
        <!-- <h3>{{ lvl.label }}</h3> -->
        <h6 class="text-dark">{{ lvl.header }}</h6>
        <hr class="my-0 mb-50">
        <div class="form-row">
          <div class="col-6 border-right">

            <strong class="text-dark d-block mb-50">Select Commission Type</strong>

            <div class="custom-control custom-radio d-inline mr-1" v-for="c_type in list.comm_types">
              <input type="radio" :name="'comm_type_'+lvl.id" class="custom-control-input" :id="'comm_type'+lvl.id+'_'+c_type.id" :value="c_type.id" v-model="lvl.comm_type"/>
              <label class="custom-control-label" :for="'comm_type'+lvl.id+'_'+c_type.id">{{ c_type.label }}</label>
            </div>

            <div class="form-row mt-1" v-if="lvl.comm_type=='flat'">
              <div class="col-4" style="margin-top: 3px;">
                <b-form-checkbox switch v-model="lvl.value_in_amount">
                  <span v-html="'Amount'"></span>
                </b-form-checkbox>
              </div>
              <div class="col-4">
                <div class="input-group">
                  <input
                    type="text"
                    class="form-control form-control-sm text-right"
                    :placeholder="lvl.value_in_amount?'Amount':'Percentage'"
                    v-model="lvl.flat_value"
                  />
                  <div class="input-group-append">
                    <span class="input-group-text form-control form-control-sm px-2">
                      <strong v-if="lvl.value_in_amount">&#163;</strong>
                      <strong v-else>&#37;</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-row mt-1" v-if="['incremental','cumulative'].includes(lvl.comm_type)">
              <div class="col text-dark">
                <table class="table table-sm table-bordered">
                  <thead>
                    <tr class="table-warning">
                      <td class="text-center">From</td>
                      <td class="text-center">To</td>
                      <!-- <td>Value Type</td> -->
                      <td class="text-center">
                        <!-- Value -->
                        <b-form-checkbox class="d-block" switch v-model="lvl.value_in_amount">
                        </b-form-checkbox>
                        In Amount
                      </td>
                      <td>
                        <span class="badge badge-warning hand d-block" @click="add_slabs(lvl.slabs)">
                          <i class="fa fa-plus"></i>
                        </span>
                      </td>
                    </tr>
                  </thead>
                  <tbody v-for="(slab, slab_index) in lvl.slabs">
                    <tr>
                      <td width="25%">
                        <input type="text" class="form-control form-control-sm text-right" placeholder="From" v-model="slab.from"/>
                      </td>
                      <td width="25%">
                        <input type="text" class="form-control form-control-sm text-right" placeholder="To" v-model="slab.to"/>
                      </td>
                      <!-- <td>
                        <b-form-checkbox
                          v-model="slab.value_in_amount"
                        >
                          <span>Amount</span>
                        </b-form-checkbox>
                      </td> -->
                      <td>
                        <div class="input-group">
                          <input type="text" class="form-control form-control-sm text-right" :placeholder="lvl.value_in_amount?'Amount':'Percentage'"  v-model="slab.value"/>
                          <div class="input-group-append ">
                            <span v-if="lvl.value_in_amount" class="input-group-text form-control form-control-sm">&#163;</span>
                            <span v-else class="input-group-text form-control form-control-sm">%</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span class="badge badge-danger hand" @click="remove_row(lvl.slabs, slab_index)">
                          <i class="fa fa-times"></i>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                  <tbody>
                    <tr>
                      <td class="text-center hand text-primary" colspan="4" v-on:click="add_slabs(lvl.slabs)">
                        <i class="fa fa-plus-circle"></i>
                        Add Student Slab
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <strong class="text-dark d-block mb-50 mt-2">Commission Calculation ({{ lvl.label }})</strong>
            <div class="custom-control custom-radio d-inline mr-1" v-for="row in list.comm_based_on">
              <input type="radio" :name="`comm_based_on_${lvl.id}`" class="custom-control-input" :id="`comm_based_on_${lvl.id}_${row.id}`" :value="row.id" v-model="lvl.comm_based_on"/>
              <label class="custom-control-label" :for="`comm_based_on_${lvl.id}_${row.id}`">
                <small>{{ row.label }}</small>
              </label>
            </div>

            <strong class="text-dark d-block mb-50 mt-2">Scholarship Calculation ({{ lvl.label }})</strong>
            <div class="custom-control custom-radio d-inline mr-1" v-for="row in list.scholarship_considarations">
              <input type="radio" :name="`scholarship_considaration_${lvl.id}`" class="custom-control-input" :id="`scholarship_considaration_${lvl.id}_${row.id}`" :value="row.id" v-model="lvl.scholarship_considaration" v-on:click="toggle_scholarship_considaration(lvl)"/>
              <label class="custom-control-label" :for="`scholarship_considaration_${lvl.id}_${row.id}`">
                <small>{{ row.label }}</small>
              </label>
            </div>

          </div>
          <div class="col">
            <strong class="text-dark d-block mb-50">Exceptional Rules</strong>

            <section id="add-countries-wrapper">

              <div class="d-flex justify-content-between rounded p-50" style="background-color: #e8aeae;">
                <strong class="text-white">Add Countries</strong>
                <span class="badge badge-warning hand" v-on:click="add_exp_countries(lvl.countries)">
                  <i class="fa fa-plus"></i>
                  Add
                </span>
              </div>

              <div class="rounded border p-50 mt-1" v-for="(exp_country, exp_country_index) in lvl.countries" :key="exp_country_index">

                <div class="d-flex justify-content-between">
                  <treeselect v-model="exp_country.country_ids" :options="treeselect_countries" placeholder="Select countries" autocomplete="off" multiple/>
                  <div class="ml-50">
                    <span class="fa-stack fa-lg hand" @click="remove_row(lvl.countries, exp_country_index)">
                      <i class="fa fa-square-o fa-stack-2x"></i>
                      <i class="fa fa-times fa-stack-1x text-danger"></i>
                    </span>
                  </div>

                </div>

                <div class="mt-50">
                  <div class="custom-control custom-radio d-inline mr-1" v-for="c_type in list.comm_types">
                    <input type="radio" :name="`countries_comm_type_${lvl.id}_${exp_country_index}`" class="custom-control-input" :id="`countries_comm_type_${lvl.id}_${exp_country_index}_${c_type.id}`" :value="c_type.id" v-model="exp_country.comm_type"/>
                    <label class="custom-control-label" :for="`countries_comm_type_${lvl.id}_${exp_country_index}_${c_type.id}`">
                      <small>{{ c_type.label }}</small>
                    </label>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="exp_country.comm_type=='flat'">
                  <div class="col-4" style="margin-top: 3px;">
                    <b-form-checkbox switch v-model="exp_country.value_in_amount">
                      <span v-html="'Amount'"></span>
                    </b-form-checkbox>
                  </div>
                  <div class="col-4">
                    <div class="input-group">
                      <input
                        type="text"
                        class="form-control form-control-sm text-right"
                        :placeholder="exp_country.value_in_amount?'Amount':'Percentage'"
                        v-model="exp_country.flat_value"
                      />
                      <div class="input-group-append">
                        <span class="input-group-text form-control form-control-sm px-2">
                          <strong v-if="exp_country.value_in_amount">&#163;</strong>
                          <strong v-else>&#37;</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="['incremental','cumulative'].includes(exp_country.comm_type)">
                  <div class="col text-dark">
                    <table class="table table-sm table-bordered mb-0">
                      <thead>
                        <tr class="table-warning">
                          <td>From</td>
                          <td>To</td>
                          <!-- <td>Value Type</td> -->
                          <td style="width:130px;">
                            <!-- Value -->
                            <b-form-checkbox class="d-inline" switch v-model="exp_country.value_in_amount">
                              In Amount
                            </b-form-checkbox>
                          </td>
                          <td>
                            <span class="badge badge-warning hand d-block" @click="add_slabs(exp_country.slabs)">
                              <i class="fa fa-plus"></i>
                            </span>
                          </td>
                        </tr>
                      </thead>
                      <tbody v-for="(slab, slab_index) in exp_country.slabs">
                        <tr>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="From" v-model="slab.from"/>
                          </td>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="To" v-model="slab.to"/>
                          </td>
                          <!-- <td>
                            <b-form-checkbox
                              v-model="slab.value_in_amount"
                            >
                              <span>Amount</span>
                            </b-form-checkbox>
                          </td> -->
                          <td>
                            <div class="input-group">
                              <input type="text" class="form-control form-control-sm text-right" :placeholder="exp_country.value_in_amount?'Amount':'Percentage'"  v-model="slab.value"/>
                              <div class="input-group-append ">
                                <span v-if="exp_country.value_in_amount" class="input-group-text form-control form-control-sm">&#163;</span>
                                <span v-else class="input-group-text form-control form-control-sm">%</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="badge badge-danger hand" @click="remove_row(exp_country.slabs, slab_index)">
                              <i class="fa fa-times"></i>
                            </span>
                          </td>
                        </tr>
                      </tbody>
                      <tbody>
                        <tr>
                          <td class="text-center hand text-primary" colspan="4" v-on:click="add_slabs(exp_country.slabs)">
                            <i class="fa fa-plus-circle"></i>
                            Add Student Slab
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- <div class="mt-1">

                    <b-form-checkbox switch v-model="exp_country.partner_college_only">
                      <small>Partner College Only</small>
                    </b-form-checkbox>

                    <b-form-checkbox class="mt-25" switch v-model="exp_country.include_domicile">
                      <small>Include Domicile</small>
                    </b-form-checkbox>

                </div> -->

              </div>

            </section>

            <!-- <section id="add-course-types-wrapper">

              <div class="d-flex justify-content-between mt-1 rounded p-50" style="background-color: #e8aeae;">
                <strong class="text-white">Add Course Type</strong>
                <span class="badge badge-warning hand" v-on:click="add_exp_course_type(lvl.course_types)">
                  <i class="fa fa-plus"></i>
                  Add
                </span>
              </div>

              <div class="rounded border p-50 mt-50" v-for="(exp_ct, exp_ct_index) in lvl.course_types" :key="exp_ct_index">

                <div class="d-flex justify-content-between">
                  <treeselect v-model="exp_ct.course_type_ids" :options="treeselect_course_types" placeholder="Select course types" autocomplete="off" multiple/>
                  <div class="ml-50">
                    <span class="fa-stack hand fa-lg" @click="remove_row(lvl.course_types, exp_ct_index)">
                      <i class="fa fa-square-o fa-stack-2x"></i>
                      <i class="fa fa-times fa-stack-1x text-danger"></i>
                    </span>
                  </div>
                </div>

                <div class="mt-50">
                  <div class="custom-control custom-radio d-inline mr-1" v-for="c_type in list.comm_types">
                    <input type="radio" :name="`ct_comm_type_${lvl.id}_${exp_ct_index}`" class="custom-control-input" :id="`ct_comm_type_${lvl.id}_${exp_ct_index}_${c_type.id}`" :value="c_type.id" v-model="exp_ct.comm_type"/>
                    <label class="custom-control-label" :for="`ct_comm_type_${lvl.id}_${exp_ct_index}_${c_type.id}`">
                      <small>{{ c_type.label }}</small>
                    </label>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="exp_ct.comm_type=='flat'">
                  <div class="col-4" style="margin-top: 3px;">
                    <b-form-checkbox switch v-model="exp_ct.value_in_amount">
                      <span v-html="'Amount'"></span>
                    </b-form-checkbox>
                  </div>
                  <div class="col-4">
                    <div class="input-group">
                      <input
                        type="text"
                        class="form-control form-control-sm text-right"
                        :placeholder="exp_ct.value_in_amount?'Amount':'Percentage'"
                        v-model="exp_ct.flat_value"
                      />
                      <div class="input-group-append">
                        <span class="input-group-text form-control form-control-sm px-2">
                          <strong v-if="exp_ct.value_in_amount">&#163;</strong>
                          <strong v-else>&#37;</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="['incremental','cumulative'].includes(exp_ct.comm_type)">
                  <div class="col text-dark">
                    <table class="table table-sm table-bordered mb-0">
                      <thead>
                        <tr class="table-warning">
                          <td>From</td>
                          <td>To</td>
                          <td style="width:130px;">
                            <b-form-checkbox class="d-inline" switch v-model="exp_ct.value_in_amount">
                              In Amount
                            </b-form-checkbox>
                          </td>
                          <td>
                            <span class="badge badge-warning hand d-block" @click="add_slabs(exp_ct.slabs)">
                              <i class="fa fa-plus"></i>
                            </span>
                          </td>
                        </tr>
                      </thead>
                      <tbody v-for="(slab, slab_index) in exp_ct.slabs">
                        <tr>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="From" v-model="slab.from"/>
                          </td>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="To" v-model="slab.to"/>
                          </td>
                          <td>
                            <div class="input-group">
                              <input type="text" class="form-control form-control-sm text-right" :placeholder="exp_ct.value_in_amount?'Amount':'Percentage'"  v-model="slab.value"/>
                              <div class="input-group-append ">
                                <span v-if="exp_ct.value_in_amount" class="input-group-text form-control form-control-sm">&#163;</span>
                                <span v-else class="input-group-text form-control form-control-sm">%</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="badge badge-danger hand" @click="remove_row(exp_ct.slabs, slab_index)">
                              <i class="fa fa-times"></i>
                            </span>
                          </td>
                        </tr>
                      </tbody>
                      <tbody>
                        <tr>
                          <td class="text-center hand text-primary" colspan="4" v-on:click="add_slabs(exp_ct.slabs)">
                            <i class="fa fa-plus-circle"></i>
                            Add Student Slab
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </section> -->

            <section id="add-courses-wrapper">

              <div class="d-flex justify-content-between mt-1 rounded p-50" style="background-color: #e8aeae;">
                <strong class="text-white">Add Courses</strong>
                <span class="badge badge-warning hand" v-on:click="add_exp_courses(lvl.courses)">
                  <i class="fa fa-plus"></i>
                  Add
                </span>
              </div>

              <div class="rounded border p-50 mt-50" v-for="(exp_course, exp_course_index) in lvl.courses" :key="exp_course_index">

                <div class="d-flex justify-content-between">
                  <treeselect
                    v-model="exp_course.course_ids"
                    :async="true"
                    :load-options="treeselect_load_courses"
                    placeholder="Select courses"
                    autocomplete="off"
                    multiple
                    :default-options="true"
                  />
                  <div class="ml-50">
                    <span class="fa-stack hand fa-lg" @click="remove_row(lvl.courses, exp_course_index)">
                      <i class="fa fa-square-o fa-stack-2x"></i>
                      <i class="fa fa-times fa-stack-1x text-danger"></i>
                    </span>
                  </div>
                </div>

                <div class="mt-50">
                  <div class="custom-control custom-radio d-inline mr-1" v-for="c_type in list.comm_types">
                    <input type="radio" :name="`course_comm_type_${lvl.id}_${exp_course_index}`" class="custom-control-input" :id="`course_comm_type_${lvl.id}_${exp_course_index}_${c_type.id}`" :value="c_type.id" v-model="exp_course.comm_type"/>
                    <label class="custom-control-label" :for="`course_comm_type_${lvl.id}_${exp_course_index}_${c_type.id}`">
                      <small>{{ c_type.label }}</small>
                    </label>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="exp_course.comm_type=='flat'">
                  <div class="col-4" style="margin-top: 3px;">
                    <b-form-checkbox switch v-model="exp_course.value_in_amount">
                      <span v-html="'Amount'"></span>
                    </b-form-checkbox>
                  </div>
                  <div class="col-4">
                    <div class="input-group">
                      <input
                        type="text"
                        class="form-control form-control-sm text-right"
                        :placeholder="exp_course.value_in_amount?'Amount':'Percentage'"
                        v-model="exp_course.flat_value"
                      />
                      <div class="input-group-append">
                        <span class="input-group-text form-control form-control-sm px-2">
                          <strong v-if="exp_course.value_in_amount">&#163;</strong>
                          <strong v-else>&#37;</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="['incremental','cumulative'].includes(exp_course.comm_type)">
                  <div class="col text-dark">
                    <table class="table table-sm table-bordered mb-0">
                      <thead>
                        <tr class="table-warning">
                          <td>From</td>
                          <td>To</td>
                          <!-- <td>Value Type</td> -->
                          <td style="width:130px;">
                            <!-- Value -->
                            <b-form-checkbox class="d-inline" switch v-model="exp_course.value_in_amount">
                              In Amount
                            </b-form-checkbox>
                          </td>
                          <td>
                            <span class="badge badge-warning hand d-block" @click="add_slabs(exp_course.slabs)">
                              <i class="fa fa-plus"></i>
                            </span>
                          </td>
                        </tr>
                      </thead>
                      <tbody v-for="(slab, slab_index) in exp_course.slabs">
                        <tr>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="From" v-model="slab.from"/>
                          </td>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="To" v-model="slab.to"/>
                          </td>
                          <!-- <td>
                            <b-form-checkbox
                              v-model="slab.value_in_amount"
                            >
                              <span>Amount</span>
                            </b-form-checkbox>
                          </td> -->
                          <td>
                            <div class="input-group">
                              <input type="text" class="form-control form-control-sm text-right" :placeholder="exp_course.value_in_amount?'Amount':'Percentage'"  v-model="slab.value"/>
                              <div class="input-group-append ">
                                <span v-if="exp_course.value_in_amount" class="input-group-text form-control form-control-sm">&#163;</span>
                                <span v-else class="input-group-text form-control form-control-sm">%</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="badge badge-danger hand" @click="remove_row(exp_course.slabs, slab_index)">
                              <i class="fa fa-times"></i>
                            </span>
                          </td>
                        </tr>
                      </tbody>
                      <tbody>
                        <tr>
                          <td class="text-center hand text-primary" colspan="4" v-on:click="add_slabs(exp_course.slabs)">
                            <i class="fa fa-plus-circle"></i>
                            Add Student Slab
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </section>

            <section id="add-partner-colleges-wrapper">

              <div class="d-flex justify-content-between mt-1 rounded p-50" style="background-color: #e8aeae;">
                <strong class="text-white">Add Partner Colleges</strong>
                <span class="badge badge-warning hand" v-on:click="add_exp_partner_college(lvl.partner_colleges)">
                  <i class="fa fa-plus"></i>
                  Add
                </span>
              </div>

              <div class="rounded border p-50 mt-50" v-for="(exp_pc, exp_pc_index) in lvl.partner_colleges" :key="exp_pc_index">

                <div class="d-flex justify-content-between">
                  <treeselect
                    v-model="exp_pc.partner_college_ids"
                    :options="args.partner_colleges"
                    placeholder="Select partner colleges"
                    autocomplete="off"
                    multiple
                  />
                  <div class="ml-50">
                    <span class="fa-stack hand fa-lg" @click="remove_row(lvl.partner_colleges, exp_pc_index)">
                      <i class="fa fa-square-o fa-stack-2x"></i>
                      <i class="fa fa-times fa-stack-1x text-danger"></i>
                    </span>
                  </div>
                </div>

                <div class="mt-50">
                  <div class="custom-control custom-radio d-inline mr-1" v-for="c_type in list.comm_types">
                    <input type="radio" :name="`pc_comm_type_${lvl.id}_${exp_pc_index}`" class="custom-control-input" :id="`pc_comm_type_${lvl.id}_${exp_pc_index}_${c_type.id}`" :value="c_type.id" v-model="exp_pc.comm_type"/>
                    <label class="custom-control-label" :for="`pc_comm_type_${lvl.id}_${exp_pc_index}_${c_type.id}`">
                      <small>{{ c_type.label }}</small>
                    </label>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="exp_pc.comm_type=='flat'">
                  <div class="col-4" style="margin-top: 3px;">
                    <b-form-checkbox switch v-model="exp_pc.value_in_amount">
                      <span v-html="'Amount'"></span>
                    </b-form-checkbox>
                  </div>
                  <div class="col-4">
                    <div class="input-group">
                      <input
                        type="text"
                        class="form-control form-control-sm text-right"
                        :placeholder="exp_pc.value_in_amount?'Amount':'Percentage'"
                        v-model="exp_pc.flat_value"
                      />
                      <div class="input-group-append">
                        <span class="input-group-text form-control form-control-sm px-2">
                          <strong v-if="exp_pc.value_in_amount">&#163;</strong>
                          <strong v-else>&#37;</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-row mt-1" v-if="['incremental','cumulative'].includes(exp_pc.comm_type)">
                  <div class="col text-dark">
                    <table class="table table-sm table-bordered mb-0">
                      <thead>
                        <tr class="table-warning">
                          <td>From</td>
                          <td>To</td>
                          <!-- <td>Value Type</td> -->
                          <td style="width:130px;">
                            <!-- Value -->
                            <b-form-checkbox class="d-inline" switch v-model="exp_pc.value_in_amount">
                              In Amount
                            </b-form-checkbox>
                          </td>
                          <td>
                            <span class="badge badge-warning hand d-block" @click="add_slabs(exp_pc.slabs)">
                              <i class="fa fa-plus"></i>
                            </span>
                          </td>
                        </tr>
                      </thead>
                      <tbody v-for="(slab, slab_index) in exp_pc.slabs">
                        <tr>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="From" v-model="slab.from"/>
                          </td>
                          <td>
                            <input type="text" class="form-control form-control-sm text-right" placeholder="To" v-model="slab.to"/>
                          </td>
                          <!-- <td>
                            <b-form-checkbox
                              v-model="slab.value_in_amount"
                            >
                              <span>Amount</span>
                            </b-form-checkbox>
                          </td> -->
                          <td>
                            <div class="input-group">
                              <input type="text" class="form-control form-control-sm text-right" :placeholder="exp_pc.value_in_amount?'Amount':'Percentage'"  v-model="slab.value"/>
                              <div class="input-group-append ">
                                <span v-if="exp_pc.value_in_amount" class="input-group-text form-control form-control-sm">&#163;</span>
                                <span v-else class="input-group-text form-control form-control-sm">%</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="badge badge-danger hand" @click="remove_row(exp_pc.slabs, slab_index)">
                              <i class="fa fa-times"></i>
                            </span>
                          </td>
                        </tr>
                      </tbody>
                      <tbody>
                        <tr>
                          <td class="text-center hand text-primary" colspan="4" v-on:click="add_slabs(exp_pc.slabs)">
                            <i class="fa fa-plus-circle"></i>
                            Add Student Slab
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="mt-1">
                  <b-form-checkbox class="mt-25" switch v-model="exp_pc.include_domicile">
                    <small>Include Domicile</small>
                  </b-form-checkbox>
                </div>

              </div>

            </section>

          </div>
        </div>
      </div>

      <hr class="my-1">
      <section id="has-pathway-wrapper"  class="rounded p-25" :style="form.ucomm.pathway.active?{'background-color': '#F9D8D8'}:''">
        <div class="form-row">
          <div class="col p-25">
            <b-form-checkbox switch v-model="form.ucomm.pathway.active" v-on:change="sync_pp()">
              <strong>Apply Pathway Commission</strong>
            </b-form-checkbox>
          </div>
        </div>
        <div class="form-row" v-if="form.ucomm.pathway.active">
          <div class="col-12">
            <hr class="mt-25 mb-50">
          </div>
          <div class="col-12 my-25 px-1" v-for="pp in form.ucomm.pathway.providers">
            <section class="rounded p-25" :style="pp.active?{'background-color': 'rgb(232, 174, 174)'}:''">
              <div class="form-row">
                <div class="col-7" style="margin-top: 3px;">
                  <b-form-checkbox switch v-model="pp.active">
                    <strong>{{ pp.name }}</strong>
                  </b-form-checkbox>
                </div>
                <div class="col-2" style="margin-top: 3px;" v-if="pp.active">
                  <b-form-checkbox switch v-model="pp.in_amount">
                    <strong>&#37; or &#163;</strong>
                  </b-form-checkbox>
                </div>
                <div class="col-3" v-if="pp.active">
                  <div class="input-group">
                    <input
                      type="text"
                      class="form-control form-control-sm text-right"
                      :placeholder="pp.in_amount?'Amount':'Percentage'"
                      v-model="pp.value"
                    />
                    <div class="input-group-append">
                      <span class="input-group-text form-control form-control-sm px-2">
                        <strong v-if="pp.in_amount">&#163;</strong>
                        <strong v-else>&#37;</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section id="target-commissions-wrapper">

        <div class="d-flex justify-content-between mt-1 rounded p-50" style="background-color: rgb(249, 216, 216);">
          <strong>Target Commission (UG+PGT)</strong>
          <span class="badge badge-warning hand" v-on:click="add_target_comm()">
            <i class="fa fa-plus"></i>
            Add
          </span>
        </div>

        <div class="rounded border p-50 mt-50" style="background-color: rgb(249, 216, 216);" v-for="(target_comm, target_comm_index) in form.ucomm.targets" :key="target_comm_index">

          <div class="d-flex justify-content-between">

            <treeselect
              class="mr-1"
              v-model="target_comm.agent_ids"
              :options="treeselect_target_agents"
              placeholder="Select Agents"
              autocomplete="off"
              multiple
            />

            <treeselect v-model="target_comm.country_ids" :options="treeselect_countries" placeholder="Select countries" autocomplete="off" multiple/>

            <div class="ml-50">
              <span class="fa-stack hand fa-lg" @click="remove_row(form.ucomm.targets, target_comm_index)">
                <i class="fa fa-square-o fa-stack-2x"></i>
                <i class="fa fa-times fa-stack-1x text-danger"></i>
              </span>
            </div>

          </div>

          <div class="mt-50">
            <div class="custom-control custom-radio d-inline mr-1" v-for="c_type in list.comm_types">
              <input type="radio" :name="`target_comm_${target_comm_index}`" class="custom-control-input" :id="`target_comm_${target_comm_index}_${c_type.id}`" :value="c_type.id" v-model="target_comm.comm_type"/>
              <label class="custom-control-label" :for="`target_comm_${target_comm_index}_${c_type.id}`">
                <small>{{ c_type.label }}</small>
              </label>
            </div>
          </div>

          <div class="form-row mt-1" v-if="target_comm.comm_type=='flat'">
            <div class="col-2" style="margin-top: 3px;">
              <b-form-checkbox switch v-model="target_comm.value_in_amount">
                <span v-html="'Amount'"></span>
              </b-form-checkbox>
            </div>
            <div class="col-2">
              <div class="input-group">
                <input
                  type="text"
                  class="form-control form-control-sm text-right"
                  :placeholder="target_comm.value_in_amount?'Amount':'Percentage'"
                  v-model="target_comm.flat_value"
                />
                <div class="input-group-append">
                  <span class="input-group-text form-control form-control-sm px-2">
                    <strong v-if="target_comm.value_in_amount">&#163;</strong>
                    <strong v-else>&#37;</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="form-row mt-1" v-if="['incremental','cumulative'].includes(target_comm.comm_type)">
            <div class="col text-dark">
              <table class="table table-sm table-bordered mb-0">
                <thead>
                  <tr class="table-warning">
                    <td>From</td>
                    <td>To</td>
                    <td width="200">
                      <b-form-checkbox class="d-inline" switch v-model="target_comm.value_in_amount">
                        In Amount
                      </b-form-checkbox>
                    </td>
                    <td width="75">
                      <span class="badge badge-warning hand d-block" @click="add_slabs(target_comm.slabs)">
                        <i class="fa fa-plus"></i>
                      </span>
                    </td>
                  </tr>
                </thead>
                <tbody v-for="(slab, slab_index) in target_comm.slabs">
                  <tr>
                    <td>
                      <input type="text" class="form-control form-control-sm text-right" placeholder="From" v-model="slab.from"/>
                    </td>
                    <td>
                      <input type="text" class="form-control form-control-sm text-right" placeholder="To" v-model="slab.to"/>
                    </td>
                    <td>
                      <div class="input-group">
                        <input type="text" class="form-control form-control-sm text-right" :placeholder="target_comm.value_in_amount?'Amount':'Percentage'"  v-model="slab.value"/>
                        <div class="input-group-append ">
                          <span v-if="target_comm.value_in_amount" class="input-group-text form-control form-control-sm">&#163;</span>
                          <span v-else class="input-group-text form-control form-control-sm">%</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-danger hand d-block" @click="remove_row(target_comm.slabs, slab_index)">
                        <i class="fa fa-times"></i>
                      </span>
                    </td>
                  </tr>
                </tbody>
                <tbody>
                  <tr>
                    <td class="text-center hand text-primary" colspan="4" v-on:click="add_slabs(target_comm.slabs)">
                      <i class="fa fa-plus-circle"></i>
                      Add Student Slab
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </section>

      <div class="form-row">

        <div class="col-8">
          <section id="has-visa-only-wrapper" class="rounded p-25 mt-1" :style="form.ucomm.visa_only.active?{'background-color': '#F9D8D8'}:''">
            <div class="form-row">
              <div class="col-6" style="margin-top: 3px;">
                <b-form-checkbox switch v-model="form.ucomm.visa_only.active">
                  <strong>Post App Support</strong>
                </b-form-checkbox>
              </div>
              <div class="col-3" style="margin-top: 3px;" v-if="form.ucomm.visa_only.active">
                <b-form-checkbox switch v-model="form.ucomm.visa_only.in_amount">
                  <strong>&#37; or &#163;</strong>
                </b-form-checkbox>
              </div>
              <div class="col-3"  v-if="form.ucomm.visa_only.active">
                <div class="input-group">
                  <input
                    type="text"
                    class="form-control form-control-sm text-right"
                    :placeholder="form.ucomm.visa_only.in_amount?'Amount':'Percentage'"
                    v-model="form.ucomm.visa_only.value"
                  />
                  <div class="input-group-append">
                    <span class="input-group-text form-control form-control-sm px-2">
                      <strong v-if="form.ucomm.visa_only.in_amount">&#163;</strong>
                      <strong v-else>&#37;</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

      </div>

    </div>

    <div class="row mt-2">
      <div class="col text-right">
        <button class="btn btn-light btn-sm mr-25" v-on:click="reset_comm_form()">Reset</button>
        <button class="btn btn-primary btn-sm" v-on:click="save_comm()" :disabled="flag.disable_submit">Save</button>
      </div>
    </div>

  </section>

</sidebar-form>
</template>

<script>
import Treeselect from '@riophae/vue-treeselect';
import SidebarForm from '../../../SidebarFormHalfScreen.vue';
import { ASYNC_SEARCH } from '@riophae/vue-treeselect'

import { BFormCheckbox } from 'bootstrap-vue-next'

export default {
  name: 'AddEditCommission',
  props: ['args'],
  components:{
    SidebarForm,
    Treeselect,
    BFormCheckbox
  },
  data:()=>{
    return {
      list:{
        levels:[
          /* {
            id:'all',
            label:'All',
            header: 'Default commission structure'
          }, */
          {
            id:'ug',
            label:'UG',
            header: 'Default commission structure (UG)'
          }, {
            id:'pgt',
            label:'PGT',
            header: 'Default commission structure (PGT)'
          }, {
            id:'pgr',
            label:'PGR',
            header: 'Default commission structure (PGR)'
          }
        ],
        comm_types:[
          {id: 'flat', label:'Flat'},
          {id: 'cumulative', label:'Cumulative'},
          {id: 'incremental', label:'Incremental'}
          
        ],
        comm_based_on:[
          {id:'total_fees',label:'Total Fees'},
          {id:'net_fees',label:'Net Fees'},
          {id:'base_fees',label:'Base Fees'}
        ],
        scholarship_considarations:[
          // {id:'before_scholarship', label:'Before Scholarship'},
          {id:'after_scholarship', label:'After Scholarship'}
        ],
        old_courses:[]
      },
      info:{},
      flag:{
        comm_form: false,
        disable_submit: false,
        show_copy_section: false
      },
      form: {
				comm: null,
        ucomm:{
          title:'',
          intake_from:'',
          intake_to:'',
          include_tt_ids:[],
          exclude_tt_ids:[],
          agent_ids:[],
          selected_levels:[],
          levels:[],
          comm_based_on:'total_fees',
          scholarship_considaration:'before_scholarship',
          visa_only:{
            active: false,
            in_amount: false,
            value: ''
          },
          pathway:{
            active: false,
            in_amount: false,
            value: '',
            providers:[]
          },
          targets:[]
        },
        copy_ucomm:{
          copy_from_prev: false,
          comm_config_id: null,
          intake_from:'',
          intake_to:'',
        }
			},
      configs: {
        flatpickr: {
          dateFormat: 'd M Y',
          //maxDate: new Date()
        }
      },
      editId: ''
    };
  },
  methods:{
		toggle_comm_form: function(edit_comm_id=null){

      //console.log('COMM ID:', edit_comm_id);

			var ref=this;

			ref.flag.comm_form=!ref.flag.comm_form;
      ref.flag.disable_submit=false;

			if(!ref.flag.comm_form){
				ref.reset_comm_form();
        ref.reset_copy_config_form();
			}else if(edit_comm_id){
        ref.get_comm_data_to_edit(edit_comm_id);
        ref.flag.show_copy_section=false;
      }else{
        ref.flag.show_copy_section=true;
      }

		},
    reset_comm_form: function(){

      this.form.ucomm={
        title:'',
        intake_from:'',
        intake_to:'',
        territory_ids:[],
        include_tt_ids:[],
        exclude_tt_ids:[],
        agents:[],
        selected_levels:[],
        levels:[],
        comm_based_on:'',
        scholarship_considaration:'',
        visa_only:{
          active: false,
          in_amount: false,
          value: ''
        },
        pathway:{
          active: false,
          in_amount: false,
          value: '',
          providers:[]
        },
        targets:[]
      }

    },
    save_comm: async function(){

      var ref=this;
      var jq=ref.jq();
      var url=ref.url('api/v1/uni/ajax/save_commission_config');

      try {
        ref.flag.disable_submit=true;
        ref.wait_me('.sidebar-form');
        var res=await jq.post(url, ref.form.ucomm);
        ref.alert(res.msg);
        ref.toggle_comm_form();
        if (res.data.process_comm_id) {
          ref.$emit('comm_config_saved', res.data.process_comm_id);
        }
      }catch(err){
        ref.alert(ref.err_msg(err), 'error');
      }finally{
        ref.wait_me('.sidebar-form', 'hide');
        ref.flag.disable_submit=false;
      }

    },
    get_comm_data_to_edit: async function(edit_comm_id){

      var ref=this;
      var jq=ref.jq();
      var url=ref.url('api/v1/uni/ajax/get_comm_data_to_edit');
      var qstr={
        id: edit_comm_id
      }

      try {

        ref.wait_me('.sidebar-form');
        var res=await jq.get(url, qstr);
        ref.form.ucomm=res.data.ucomm;

        ref.sync_pp();

      }catch(err){
        ref.alert(ref.err_msg(err), 'error');
      }finally{
        ref.wait_me('.sidebar-form', 'hide');
      }

    },
    add_ucomm_pd: function(row){

      row.percentage_distributions.push({
        stu_range_from:'',
        stu_range_to:'',
        percentage:''
			});

    },
    remove_ucomm_pd: function(row_pd, index){
			this.remove_row(
				row_pd,
				index
			);
    },
    create_from_scratch: function(){
      this.flag.show_copy_section=false;
      this.reset_comm_form();
    },
    copy_prev_uni_config: async function(){

      var ref=this;

      if(!ref.form.copy_ucomm.intake_from){
        ref.alert('Please select intake duration form (start) date.', 'error');
        return;
      }else if(!ref.form.copy_ucomm.intake_to){
        ref.alert('Please select intake duration to (end) date.', 'error');
        return;
      }else if(!ref.form.copy_ucomm.comm_config_id){
        ref.alert('Please select previous commission configuration.', 'error');
        return;
      }

      await ref.get_comm_data_to_edit(
        ref.form.copy_ucomm.comm_config_id
      );

      this.flag.show_copy_section=false;
      ref.reset_copy_config_form();

      ref.form.ucomm.title='Copy of '+ref.form.ucomm.title;
      ref.form.ucomm.id='';
      ref.form.ucomm.intake_from=ref.form.copy_ucomm.intake_from;
      ref.form.ucomm.intake_to=ref.form.copy_ucomm.intake_to;

    },
    reset_copy_config_form: function(){

      this.form.copy_ucomm.copy_from_prev=false;
      this.form.copy_ucomm.comm_config_id=null;

    },
    add_level_details: function(lvl){

      return {
        id: lvl.id,
        label: lvl.label,
        header: lvl.header,
        comm_type:'flat',
        value_in_amount: false,
        flat_value:'',
        comm_based_on:'total_fees',
        scholarship_considaration:'before_scholarship',
        slabs:[],
        countries:[],
        course_types:[],
        courses:[],
        partner_colleges:[],
        visa_only:{
          active: false,
          in_amount: false,
          value: ''
        },
        pathway:{
          active: false,
          in_amount: false,
          value: '',
          providers:[]
        },
        targets:[]
      }

    },
    add_slabs: function(row){
      row.push({
        from:'',
        to:'',
        value_in_amount: false,
        value:''
      });
    },
    add_exp_countries: function(row){
      row.push({
        country_ids:[],
        comm_type:'flat',
        value_in_amount: false,
        flat_value:'',
        slabs:[],
        //partner_college_only: false,
        //include_domicile: false
      });
    },
    add_exp_course_type: function(row){
      row.push({
        course_type_ids:[],
        comm_type:'flat',
        value_in_amount: false,
        flat_value:'',
        slabs:[]
      });
    },
    add_exp_courses: function(row){
      row.push({
        course_ids:[],
        comm_type:'flat',
        value_in_amount: false,
        flat_value:'',
        slabs:[]
      });
    },
    add_exp_partner_college: function(row){
      row.push({
        partner_college_ids:[],
        comm_type:'flat',
        value_in_amount: false,
        flat_value:'',
        slabs:[],
        // partner_college_only: false,
        include_domicile: false
      });
    },
    treeselect_load_courses: async function({ action, searchQuery, callback }){

      if(action===ASYNC_SEARCH){

        var ref=this;
        var jq=ref.jq();
        var url=ref.url('api/v1/uni/ajax/search_treeselect_courses');

        var qstr={
          course_query: searchQuery
        }

        try{

          var res=await jq.get(url, qstr);
          callback(null, res.data.courses);

        }catch(err){
          console.log(err);
          callback(null, []);
        }

      }

    },
    sync_levels: function(){

      let ref=this;
      let s_levels=ref.form.ucomm.selected_levels;
      let levels=ref.form.ucomm.levels;

      let add_levels=s_levels.filter(id=>{

        return !levels.find(level=>{
          return level.id==id;
        });

      });

      let remove_levels=levels.filter(level=>{

        return !s_levels.find(id=>{
          return level.id==id;
        });

      });

      remove_levels=remove_levels.map(i=>i.id);

      levels.forEach((lvl, index)=>{
        if(remove_levels.includes(lvl.id)){
          ref.remove_row(levels, index);
        }
      });

      ref.list.levels.forEach(row=>{
        if(add_levels.includes(row.id)){
          levels.push(ref.add_level_details(row));
        }
      });



    },
    load_old_courses: async function(){

      let ref=this;
      let form=ref.form.ucomm;

      if(!form.id) return;

      let course_ids=[];

      form.levels.forEach(level=>{
        level.courses.forEach(course=>{
          course_ids=[...course_ids, ...course.course_ids];
        });
      });

      var jq=ref.jq();
      var url=ref.url('api/v1/uni/ajax/ucomm_old_courses');

      var qstr={
        course_ids: course_ids
      }

      try{

        var res=await jq.get(url, qstr);
        ref.list.old_courses=res.data.old_courses;

      }catch(err){
        console.log(err);
      }

    },
    check_intake_duration: function(selectedDates, dateStr, instance){
      //console.log(dateStr);
      this.$refs.new_comm_intke_to_date.fp.set('minDate', dateStr);
    },
    check_intake_duration_2: function(selectedDates, dateStr, instance){
      //console.log(dateStr);
      this.$refs.copy_comm_intke_to_date.fp.set('minDate', dateStr);
    },
    sync_pp: function(){

      let ref=this;
      let pathway=ref.form.ucomm.pathway;

      if(!pathway.active){
        pathway.providers=[];
        return;
      }

      //console.log(pathway);
      //console.log(ref.args);

      ref.args.pathway_providers.forEach(row=>{

        let pp_exists=pathway.providers.find(i_row=>i_row.id==row.id);

        if(!pp_exists){
          pathway.providers.push({
            id: row.id,
            name: row.name,
            code: row.code,
            active: false,
            in_amount: false,
            value: ''
          });
        }

      });

    },
    add_target_comm: function(){

      let ref=this;

      ref.form.ucomm.targets.push({
        agent_ids:[],
        country_ids:[],
        comm_type:'flat',
        value_in_amount: false,
        flat_value:'',
        slabs:[]
      });

    },
    toggle_scholarship_considaration: function(lvl){

      console.log('toggle_scholarship_considaration');
      console.log(lvl);

      if(lvl.scholarship_considaration=='after_scholarship'){
        lvl.scholarship_considaration='before_scholarship';
      }else if(lvl.scholarship_considaration=='before_scholarship'){
        lvl.scholarship_considaration='after_scholarship';
      }

    }
  },
  computed: {
    treeselect_territories: function(){
      if (this.args.territories.length) {
        return this.args.territories.map(row=>{
          return {
            id: row.id,
            label: row.name
          }
        });
      } else {
        return []
      }
    },
    treeselect_prev_comm_configs: function(){
      if (this.args.uni_comm_configs.length) {
        return this.args.uni_comm_configs.map(row=>{
          return {
            id: row.id,
            label: row.parsed_comm_configs.title
          }
        });
      } else {
        return []
      }
    },
    treeselect_countries: function(){
      if (this.args.countries.length) {
        return this.args.countries.map(row=>{
          return {
            id: row.id,
            label: row.name
          }
        });
      } else {
        return []
      }
    },
    treeselect_course_types: function(){
      if (this.args.course_types.length) {
        return this.args.course_types.map(row=>{
          return {
            id: row.id,
            label: row.name
          }
        });
      } else {
        return []
      }
    },
    treeselect_target_agents: function(){
      if (!Array.isArray(this.form.ucomm.agent_ids)) {
        return [];
      }

      // Filter agents based on ucomm.agent_ids
      return this.args.agents.filter(agent =>
        this.form.ucomm.agent_ids.includes(agent.id)
      );
    },
	},
  created(){
    this.setup_urls();
  },
  mounted: function(){
    //this.reset_comm_form();
    //console.log('Args: ', this.args);
  }
}
</script>

<style>
.level-wise-details-row{
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 5px;
}
.input-group-text {
  padding: 3px !important;
}
.table_edit_commission {
  border: 1px solid #f6e7ae;
}

.table_edit_commission tr td{
  padding: 5px;
}
</style>
